const { createRun, applyInput, stepRun } = (() => {
    const rules = typeof module !== 'undefined' && module.exports
        ? require('./rules')
        : { stepTiming, stepVerticalMotion, overlaps, redeemLife }

    const spawnOrder = ['ghost', 'box', 'coin', 'apple']
    const sizes = {
        ghost: { w: 100, h: 100 },
        coin: { w: 20, h: 20 },
        apple: { w: 40, h: 40 },
    }

    function createRun(canvasSize) {
        const player = {
            pos: { x: 300, y: 600 },
            size: { w: 50, h: 50 },
            ground: canvasSize.h - 150,
            speed: 6,
            alive: true,
            animation: { col: 0, row: 0 },
            frame: { col: 0, row: 0, y: 600 },
        }
        movePlayer(player)
        return {
            canvasSize: { ...canvasSize },
            timer: 0, score: 0, distance: 0, velocity: 2,
            lifes: 3, coinsCounter: 0, canCollide: true,
            lastGhost: -1, lastBox: -1,
            player,
            background: { x: 0, visibleX: 0, speed: 2 },
            entities: { ghost: [], box: [], coin: [], apple: [] },
        }
    }

    function applyInput(state, action) {
        const player = state.player
        if (action === 'fly') {
            player.pos.y -= 3
            player.speed = -4
        }
        if (action === 'down') {
            player.pos.y += 5
            player.speed = 6
        }
    }

    function movePlayer(player) {
        const { y, speed } = rules.stepVerticalMotion(player.pos.y, player.speed, 0.2, 100, player.ground)
        player.pos.y = y
        player.speed = speed
    }

    function spawnEntity(state, type, random) {
        const { w, h } = state.canvasSize
        const entity = {
            pos: { x: w, y: 300 },
            velocity: state.velocity,
            spawnTick: state.timer,
            animation: 0,
            frame: 0,
        }
        if (type === 'box') {
            entity.size = { w: Math.floor(random() * 51 + 50), h: Math.floor(random() * 101 + (h - 600)) }
            entity.verticalSpeed = 3
        } else {
            entity.pos.y = Math.floor(random() * (h - 299) + 100)
            entity.size = { ...sizes[type] }
        }
        // The legacy constructors moved a new entity once before the regular movement pass.
        moveEntity(entity, type, h)
        state.entities[type].push(entity)
    }

    function moveEntity(entity, type, height) {
        entity.pos.x -= entity.velocity
        if (type === 'box') {
            if (entity.pos.y >= height - entity.size.h - 80) entity.verticalSpeed *= -1
            if (entity.pos.y < 100) entity.verticalSpeed *= -1
            entity.pos.y += entity.verticalSpeed
        }
    }

    function clearOffscreen(state) {
        const { entities } = state
        const ghostCount = entities.ghost.length
        const boxCount = entities.box.length
        entities.ghost = entities.ghost.filter(entity => entity.pos.x >= -100)
        entities.box = entities.box.filter(entity => entity.pos.x >= -100)
        state.lastGhost -= ghostCount - entities.ghost.length
        state.lastBox -= boxCount - entities.box.length
        entities.coin = entities.coin.filter(entity => entity.pos.x >= 0)
        entities.apple = entities.apple.filter(entity => entity.pos.x >= 0)
    }

    function damageContacts(state, entities, lastContact, enabled, effects) {
        entities.forEach((entity, index) => {
            if (enabled && rules.overlaps(entity, state.player)) {
                if (state[lastContact] !== index) {
                    state.lifes--
                    state[lastContact] = index
                    effects.push('hurt')
                }
            } else if (state[lastContact] === index) {
                state[lastContact] = -1
            }
        })
    }

    function checkContacts(state, effects) {
        const { ghost, box, coin, apple } = state.entities
        damageContacts(state, ghost, 'lastGhost', state.canCollide, effects)
        // Preserve the existing removal and coin–ghost check order for spec 003.
        coin.forEach(entity => {
            if (rules.overlaps(entity, state.player)) {
                coin.splice(0, 1)
                state.coinsCounter++
                effects.push('coin')
            }
            coin.forEach(other => {
                ghost.forEach(obstacle => {
                    if (rules.overlaps(other, obstacle)) coin.splice(0, 1)
                })
            })
        })
        damageContacts(state, box, 'lastBox', true, effects)
        apple.forEach(entity => {
            if (rules.overlaps(entity, state.player)) {
                apple.splice(0, 1)
                state.lifes = 0
                effects.push('hurt')
            }
        })
        const redemption = rules.redeemLife(state.lifes, state.coinsCounter)
        if (redemption) {
            state.lifes = redemption.lives
            state.coinsCounter = redemption.coins
            effects.push('redeem')
        }
    }

    function advanceDeathAnimation(player, timer) {
        if (timer % 25 === 0) {
            player.animation.row = 7
            player.animation.col = Math.min(7, player.animation.col + 1)
        }
    }

    function advancePresentation(state) {
        const { background, canvasSize, player, entities, timer } = state
        background.visibleX = background.x
        if (background.x <= -canvasSize.w) background.x = 0
        background.x -= background.speed

        player.frame = { ...player.animation, y: player.pos.y }
        if (player.alive) {
            const standing = player.pos.y === player.ground
            if (timer % (standing ? 5 : 10) === 0) {
                player.animation.row = standing ? 3 : 5
                player.animation.col = (player.animation.col + 1) % 8
            }
        } else {
            advanceDeathAnimation(player, timer)
        }

        for (const [type, cadence] of [['ghost', 10], ['coin', 5]]) {
            for (const entity of entities[type]) {
                entity.frame = entity.animation
                if (timer % cadence === 0) entity.animation = (entity.animation + 1) % 6
            }
        }
    }

    function stepRun(state, random) {
        const effects = []
        const { timing, spawns } = rules.stepTiming(state)
        Object.assign(state, timing)
        for (const type of spawnOrder) {
            if (spawns[type]) spawnEntity(state, type, random)
        }
        clearOffscreen(state)
        movePlayer(state.player)
        for (const type of spawnOrder) {
            for (const entity of state.entities[type]) moveEntity(entity, type, state.canvasSize.h)
        }
        checkContacts(state, effects)
        advancePresentation(state)

        if (state.lifes === 0) {
            state.player.alive = false
            state.canCollide = false
            advanceDeathAnimation(state.player, state.timer)
            effects.push('gameOver')
        }
        return effects
    }

    return { createRun, applyInput, stepRun }
})()

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createRun, applyInput, stepRun }
}
