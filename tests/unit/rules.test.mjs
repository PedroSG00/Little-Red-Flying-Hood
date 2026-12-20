import assert from 'node:assert/strict'
import { test } from 'vitest'
import rules from '../../src/game/rules.js'

const {
    stepTiming,
    stepVerticalMotion,
    overlaps,
    redeemLife,
} = rules

test('the first 1,200 ticks preserve spawn cadence, scoring, and speed changes', () => {
    let timing = { timer: 0, score: 0, distance: 0, velocity: 2 }
    const spawnTicks = { ghost: [], box: [], coin: [], apple: [] }
    const speedChanges = []

    for (let tick = 1; tick <= 1200; tick++) {
        const next = stepTiming(timing)
        if (next.timing.velocity !== timing.velocity) speedChanges.push(tick)
        timing = next.timing

        assert.equal(timing.timer, tick)
        assert.equal(timing.score, Math.floor(tick / 10))
        for (const [type, shouldSpawn] of Object.entries(next.spawns)) {
            if (shouldSpawn) spawnTicks[type].push(tick)
        }
    }

    assert.deepEqual(spawnTicks, {
        ghost: [175, 350, 525, 700, 875, 1050],
        box: [553, 1106],
        coin: [324, 648, 972],
        apple: [463, 926],
    })
    assert.deepEqual(speedChanges, [176, 351, 526, 701, 876, 1051])
    assert.ok(Math.abs(timing.velocity - 3.2) < 1e-10)
})

test('vertical motion applies gravity in the air and preserves the ground correction', () => {
    const gravity = 0.2
    const ceiling = 100
    const ground = 570

    assert.deepEqual(stepVerticalMotion(500, -4, gravity, ceiling, ground), {
        y: 496, speed: -3.8,
    })
    const landing = stepVerticalMotion(569, 6, gravity, ceiling, ground)
    assert.deepEqual(landing, { y: 575, speed: 6.2 })
    assert.deepEqual(stepVerticalMotion(landing.y, landing.speed, gravity, ceiling, ground), {
        y: ground, speed: 6.2,
    })
})

test('vertical motion uses the existing ceiling offset and speed adjustment', () => {
    const result = stepVerticalMotion(103, -4, 0.2, 100, 570)
    assert.equal(result.y, 101)
    assert.ok(Math.abs(result.speed + 2.8) < 1e-10)
})

test('hitboxes require overlap on both axes, excluding edge contact', () => {
    const hitbox = (x, y) => ({ pos: { x, y }, size: { w: 10, h: 10 } })
    const origin = hitbox(0, 0)

    assert.equal(overlaps(origin, hitbox(9, 9)), true)
    assert.equal(overlaps(hitbox(9, 9), origin), true)
    assert.equal(overlaps(origin, hitbox(10, 0)), false)
    assert.equal(overlaps(origin, hitbox(0, -10)), false)
    assert.equal(overlaps(origin, hitbox(12, 12)), false)
})

test('redeeming coins restores one life and clears the full coin counter', () => {
    assert.deepEqual(redeemLife(2, 3), { lives: 3, coins: 0 })
    assert.deepEqual(redeemLife(1, 4), { lives: 2, coins: 0 })
})

test('redemption has no effect with insufficient coins or full health', () => {
    assert.equal(redeemLife(2, 2), null)
    assert.equal(redeemLife(3, 10), null)
})
