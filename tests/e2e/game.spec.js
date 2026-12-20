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
})
