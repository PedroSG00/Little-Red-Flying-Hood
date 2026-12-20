function stepTiming({ timer, score, distance, velocity }) {
    const tick = timer + 1
    const speedIncreases = distance === 1
    // The existing spawn interval adjustments apply only on the speed-change tick.
    const ghostInterval = speedIncreases ? 175 - 0.2 : 175
    const boxInterval = speedIncreases ? 553 - 0.2 : 553

    return {
        timing: {
            timer: tick,
            score: tick % 10 === 0 ? score + 1 : score,
            distance: (speedIncreases ? 0 : distance) + (tick % 175 === 0 ? 1 : 0),
            velocity: speedIncreases ? velocity + 0.2 : velocity,
        },
        spawns: {
            ghost: tick % ghostInterval === 0,
            box: tick % boxInterval === 0,
            coin: tick % 324 === 0,
            apple: tick % 463 === 0,
        },
    }
}

function stepVerticalMotion(y, speed, gravity, ceiling, ground) {
    if (y < ground) {
        y += speed
        speed += gravity
    } else {
        y = ground
    }

    if (y <= ceiling) {
        y = ceiling + 1
        speed += 1
    }

    return { y, speed }
}

function overlaps(first, second) {
    return first.pos.x < second.pos.x + second.size.w &&
        first.pos.x + first.size.w > second.pos.x &&
        first.pos.y < second.pos.y + second.size.h &&
        first.pos.y + first.size.h > second.pos.y
}

function redeemLife(lives, coins) {
    if (lives < 3 && coins >= 3) {
        return { lives: lives + 1, coins: 0 }
    }

    return null
}

// Keep the game loadable as a classic browser script and the rules importable in Node tests.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { stepTiming, stepVerticalMotion, overlaps, redeemLife }
}
