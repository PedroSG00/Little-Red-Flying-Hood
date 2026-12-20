/* global app, createRun, applyInput, stepRun */
const { test, expect } = require('@playwright/test')
const { resolve } = require('node:path')
const { pathToFileURL } = require('node:url')

const gameUrl = pathToFileURL(resolve(__dirname, '../../index.html')).href
const clockStart = Date.UTC(2026, 0, 1)

test.beforeEach(async ({ page }) => {
    await page.route('https://fonts.googleapis.com/**', route => route.abort())
    await page.clock.install({ time: clockStart })
    await page.addInitScript(() => {
        const fillText = CanvasRenderingContext2D.prototype.fillText
        const drawImage = CanvasRenderingContext2D.prototype.drawImage
        window.canvasReadings = { textByX: {}, playerY: null, playerSprite: null }

        CanvasRenderingContext2D.prototype.fillText = function (text, x, ...rest) {
            window.canvasReadings.textByX[x] = text
            return fillText.call(this, text, x, ...rest)
        }

        CanvasRenderingContext2D.prototype.drawImage = function (image, ...args) {
            const result = drawImage.call(this, image, ...args)
            if (image.src?.endsWith('/AnimationSheet_Character.png')) {
                window.canvasReadings.playerSprite = image
                if (image.complete && image.naturalWidth) window.canvasReadings.playerY = args[5]
            }
            return result
        }
    })
})

test('Play starts the local game and draws the initial HUD and increasing score', async ({ page }) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(gameUrl)
    await page.clock.pauseAt(clockStart + 60_000)
    const playButton = page.getByRole('button', { name: 'Play!' })
    const canvas = page.locator('#canvas')

    await expect(playButton).toBeVisible()
    await expect(canvas).toBeHidden()
    await playButton.click()
    await expect(playButton).toBeHidden()
    await expect(canvas).toBeVisible()

    await page.clock.runFor(17)
    const initialHud = await page.evaluate(() => window.canvasReadings.textByX)
    expect(initialHud).toMatchObject({ 150: '3', 200: 'SCORE 0', 450: '0' })
    await page.clock.runFor(160)
    expect(await page.evaluate(() => window.canvasReadings.textByX[200])).toBe('SCORE 1')
    expect(errors).toEqual([])
})

test('Space moves the visible player up and Down Arrow moves it down', async ({ page }) => {
    await page.goto(gameUrl)
    await page.clock.pauseAt(clockStart + 60_000)
    await page.getByRole('button', { name: 'Play!' }).click()
    // Wait for the image instance the game is actually drawing.
    await page.evaluate(() => window.canvasReadings.playerSprite.decode())
    await page.clock.runFor(17)
    const atRest = await page.evaluate(() => window.canvasReadings.playerY)
    expect(atRest).toBe(570)

    await page.keyboard.press('Space')
    await page.clock.runFor(80)
    const afterFlight = await page.evaluate(() => window.canvasReadings.playerY)
    expect(afterFlight).toBeLessThan(atRest)

    await page.keyboard.press('ArrowDown')
    await page.clock.runFor(17)
    expect(await page.evaluate(() => window.canvasReadings.playerY)).toBeGreaterThan(afterFlight)

    const repeatedFlight = await page.evaluate(() => {
        const { player } = app.state
        const startingY = player.pos.y
        document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
        document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', repeat: true }))
        const afterRepeat = player.pos.y
        document.dispatchEvent(new KeyboardEvent('keyup', { key: ' ' }))
        return { delta: player.pos.y - startingY, speed: player.speed, releaseDelta: player.pos.y - afterRepeat }
    })
    expect(repeatedFlight).toEqual({ delta: -6, speed: -4, releaseDelta: 0 })
})

test('drawing zero, one, or several times per tick produces the same run state', async ({ page }) => {
    await page.goto(gameUrl)
    await page.clock.pauseAt(clockStart + 60_000)
    await page.getByRole('button', { name: 'Play!' }).click()
    const result = await page.evaluate(() => {
        const states = Array.from({ length: 3 }, () => createRun(app.state.canvasSize))
        let changedByDraw = false
        let firstDifference = null
        for (let tick = 1; tick <= 650; tick++) {
            for (const [index, state] of states.entries()) {
                if (tick === 8) {
                    applyInput(state, 'fly')
                    applyInput(state, 'fly')
                }
                if (tick === 9) applyInput(state, 'fly')
                stepRun(state, () => 0)
                const before = JSON.stringify(state)
                if (index === 1) app.renderer.draw(state)
                if (index === 2 && tick % 2 === 0) {
                    app.renderer.draw(state)
                    app.renderer.draw(state)
                }
                if (before !== JSON.stringify(state)) changedByDraw = true
            }
            if (new Set(states.map(state => JSON.stringify(state))).size !== 1) {
                firstDifference = tick
                break
            }
        }
        return { changedByDraw, firstDifference }
    })
    expect(result).toEqual({ changedByDraw: false, firstDifference: null })
})

test('an apple hit draws the game-over score and reloads the start screen', async ({ page }) => {
    await page.addInitScript(() => {
        const play = HTMLMediaElement.prototype.play
        const pause = HTMLMediaElement.prototype.pause
        window.audioCalls = []
        HTMLMediaElement.prototype.play = function () {
            window.audioCalls.push(['play', this.src.split('/').at(-1)])
            return play.call(this)
        }
        HTMLMediaElement.prototype.pause = function () {
            window.audioCalls.push(['pause', this.src.split('/').at(-1)])
            return pause.call(this)
        }
    })
    await page.goto(gameUrl)
    await page.clock.pauseAt(clockStart + 60_000)
    const playButton = page.getByRole('button', { name: 'Play!' })
    await playButton.click()
    await page.evaluate(() => {
        app.state.entities.apple.push({
            pos: { x: 320, y: 570 },
            size: { w: 40, h: 40 },
            velocity: 2,
        })
    })
    await page.clock.runFor(17)
    const firstTick = await page.evaluate(() => ({
        tick: app.state.timer,
        lives: app.state.lifes,
        hudLives: window.canvasReadings.textByX[150],
        audio: window.audioCalls,
    }))
    expect(firstTick).toEqual({
        tick: 1,
        lives: 0,
        hudLives: '0',
        audio: [
            ['play', 'spookymusic.mp3'], ['play', 'hurt.wav'],
            ['pause', 'spookymusic.mp3'], ['play', 'gameover.mp3'],
        ],
    })

    await page.clock.runFor(3000)
    const gameOverText = await page.evaluate(() => Object.values(window.canvasReadings.textByX))
    expect(gameOverText).toEqual(expect.arrayContaining(['YOU', 'DEAD', expect.stringMatching(/^SCORE: \d+$/)]))
    await page.clock.runFor(7000)
    await expect(playButton).toBeVisible()
})
