import assert from 'node:assert/strict'
import { test } from 'vitest'
import simulation from '../../src/game/simulation.js'

const { createRun, applyInput, stepRun } = simulation
const viewport = { w: 1280, h: 720 }
const random = () => 0

test('a headless run preserves startup, repeated impulses, and the visible flight frame', () => {
    const state = createRun(viewport)
    assert.deepEqual([state.lifes, state.coinsCounter, state.score, state.player.pos.y, state.player.speed],
        [3, 0, 0, 570, 6])

    const input = {
        1: ['fly'], 4: ['down'], 8: ['fly', 'fly'], 9: ['fly'],
    }
    const observed = []
    for (let tick = 1; tick <= 11; tick++) {
        for (const action of input[tick] ?? []) applyInput(state, action)
        assert.deepEqual(stepRun(state, random), [])
        observed.push([
            state.player.pos.y, state.player.speed, state.player.frame.col, state.player.frame.row,
        ])
    }
    assert.deepEqual(observed, [
        [563, -3.8, 0, 0], [559.2, -3.5999999999999996, 0, 0], [555.6, -3.3999999999999995, 0, 0],
        [566.6, 6.2, 0, 0], [572.8000000000001, 6.4, 0, 0], [570, 6.4, 0, 0], [570, 6.4, 0, 0],
        [560, -3.8, 0, 0], [553, -3.8, 0, 0], [549.2, -3.5999999999999996, 0, 0],
        [545.6, -3.3999999999999995, 1, 5],
    ])
})

test('a 1,200-tick run preserves spawn positions, score, speed changes, and background wrap', () => {
    const state = createRun(viewport)
    state.player.pos.x = -1000
    const spawns = { ghost: [], box: [], coin: [], apple: [] }
    const speedChanges = []
    const wrap = []
    const rounded = value => Number(value.toFixed(2))
    for (let tick = 1; tick <= 1200; tick++) {
        const speed = state.velocity
        assert.deepEqual(stepRun(state, random), [])
        assert.equal(state.lifes, 3)
        assert.equal(state.score, Math.floor(tick / 10))
        if (state.velocity !== speed) speedChanges.push(tick)
        if (tick >= 640 && tick <= 642) wrap.push(state.background.visibleX)
        for (const [type, positions] of Object.entries(spawns)) {
            for (const entity of state.entities[type]) {
                if (entity.spawnTick === tick) positions.push([tick, rounded(entity.pos.x), entity.pos.y])
            }
        }
    }
    assert.deepEqual(spawns, {
        ghost: [[175, 1276, 100], [350, 1275.6, 100], [525, 1275.2, 100], [700, 1274.8, 100],
            [875, 1274.4, 100], [1050, 1274, 100]],
        box: [[553, 1274.8, 306], [1106, 1273.6, 306]],
        coin: [[324, 1275.6, 100], [648, 1274.8, 100], [972, 1274, 100]],
        apple: [[463, 1275.2, 100], [926, 1274, 100]],
    })
    assert.deepEqual(speedChanges, [176, 351, 526, 701, 876, 1051])
    assert.deepEqual(wrap, [-1278, -1280, -2])
})

test('isolated contacts preserve remaining entities, counters, and ordered effects', () => {
    const cases = [
        ['ghost', 3, 0, 2, 0, 1, ['hurt']],
        ['box', 3, 0, 2, 0, 1, ['hurt']],
        ['coin', 3, 0, 3, 1, 0, ['coin']],
        ['coin', 2, 2, 3, 0, 0, ['coin', 'redeem']],
        ['apple', 3, 0, 0, 0, 0, ['hurt', 'gameOver']],
    ]
    for (const [type, initialLives, initialCoins, lives, coins, remaining, effects] of cases) {
        const state = createRun(viewport)
        state.lifes = initialLives
        state.coinsCounter = initialCoins
        state.entities[type].push({
            pos: { x: 320, y: 570 },
            size: { w: 40, h: 40 },
            velocity: 2,
            verticalSpeed: 3,
            animation: 0,
            frame: 0,
        })
        assert.deepEqual(stepRun(state, random), effects, type)
        assert.deepEqual([state.lifes, state.coinsCounter, state.entities[type].length],
            [lives, coins, remaining], type)
    }
})
