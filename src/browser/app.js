const gameCues = {
    hurt: ['./sound/hurt.wav', 0.2],
    coin: ['./sound/coin.mp3', 0.3],
    redeem: ['./sound/magic.mp3', 1],
}

const app = {
    gameOverSound: new Audio('./sound/gameover.mp3'),
    musicBackground: new Audio('./sound/spookymusic.mp3'),

    init() {
        const canvas = document.querySelector('#canvas')
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        this.state = createRun({ w: canvas.width, h: canvas.height })
        this.renderer = createRenderer(canvas.getContext('2d'))
        this.renderer.drawPlayer(this.state.player)

        document.addEventListener('keydown', event => {
            if (event.key === ' ') applyInput(this.state, 'fly')
            if (event.key === 'ArrowDown') applyInput(this.state, 'down')
        })

        setInterval(() => {
            const effects = stepRun(this.state, Math.random)
            for (const effect of effects) {
                if (effect !== 'gameOver') this.playCue(effect)
            }
            this.renderer.draw(this.state)
            if (effects.includes('gameOver')) this.gameOver()
        }, 1000 / 60)

        this.musicBackground.loop = true
        this.musicBackground.volume = 0.07
        this.musicBackground.play()
    },

    playCue(effect) {
        const [src, volume] = gameCues[effect]
        const sound = new Audio(src)
        sound.volume = volume
        sound.play()
    },

    gameOver() {
        this.musicBackground.pause()
        this.gameOverSound.volume = 0.1
        this.gameOverSound.play()

        setTimeout(() => {
            // Keep the existing interval and reload behavior until spec 003.
            clearInterval(1)
            this.renderer.drawGameOver(this.state)
        }, 3000)
        setTimeout(() => window.location.reload(), 10000)
    },
}
