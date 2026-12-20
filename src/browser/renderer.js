function createRenderer(ctx) {
    const makeImage = src => {
        const image = new Image()
        image.src = src
        return image
    }

    const backgroundImage = makeImage('./img/Flat Night 2 BG.png')
    const playerImage = makeImage('./img/AnimationSheet_Character.png')
    const entityImages = new WeakMap()

    function imageFor(entity, src) {
        if (!entityImages.has(entity)) entityImages.set(entity, makeImage(src))
        return entityImages.get(entity)
    }

    function drawPlayer(player) {
        const { col, row, y } = player.frame
        const width = playerImage.width / 8
        const height = playerImage.height / 9
        ctx.drawImage(playerImage, col * width, row * (height + 0.3), width, height,
            player.pos.x, y, 100, 100)
    }

    function drawBox({ pos, size }) {
        ctx.beginPath()
        ctx.fillStyle = '#473d69'
        ctx.fillRect(pos.x, pos.y, size.w, size.h)
        ctx.strokeStyle = 'red'
        ctx.lineWidth = 7
        ctx.rect(pos.x, pos.y, size.w, size.h)
        ctx.stroke()
        ctx.closePath()
    }

    function drawSprite(entity, src, width, height) {
        const image = imageFor(entity, src)
        const frameWidth = image.width / 6
        ctx.drawImage(image, entity.frame * frameWidth, 0, frameWidth, image.height,
            entity.pos.x, entity.pos.y, width, height)
    }

    function drawHud(state) {
        const heart = makeImage('./img/heart.png')
        ctx.drawImage(heart, 0, 0, heart.width, heart.height, 100, 45, 35, 35)
        ctx.fillStyle = 'white'
        ctx.font = '35px Griffy'
        ctx.fillText(`${state.lifes}`, 150, 75)

        const coin = makeImage('./img/coin.png')
        ctx.drawImage(coin, 0, 0, coin.width / 6, coin.height, 400, 45, 35, 35)
        ctx.fillStyle = 'yellow'
        ctx.font = '35px  Griffy'
        ctx.fillText(`${state.coinsCounter}`, 450, 75)

        ctx.fillStyle = 'white'
        ctx.font = '35px Griffy'
        ctx.fillText(`SCORE ${state.score}`, 200, 75)
    }

    function draw(state) {
        const { canvasSize: { w, h }, background, entities, player } = state
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(backgroundImage, background.visibleX, 0, w, h)
        ctx.drawImage(backgroundImage, background.visibleX + w, 0, w, h)
        drawHud(state)
        drawPlayer(player)
        for (const box of entities.box) drawBox(box)
        for (const apple of entities.apple) {
            const image = imageFor(apple, './img/apple.png')
            ctx.drawImage(image, 0, 0, image.width, image.height,
                apple.pos.x, apple.pos.y, apple.size.w, apple.size.h)
        }
        for (const ghost of entities.ghost) drawSprite(ghost, './img/ghostNew.png', ghost.size.w, ghost.size.h)
        for (const coin of entities.coin) drawSprite(coin, './img/coin.png', 35, 35)
    }

    function drawGameOver({ canvasSize: { w, h }, score }) {
        ctx.fillStyle = '#eb2646'
        ctx.font = '75px Griffy'
        ctx.fillText(`SCORE: ${score}`, w / 2 - 200, h / 2 + 100)
        ctx.fillStyle = 'white'
        ctx.font = '100px Griffy'
        ctx.fillText('YOU', w / 2 - 300, h / 2 - 20)
        ctx.fillStyle = '#eb2646'
        ctx.font = '100px Griffy'
        ctx.fillText('DEAD', w / 2, h / 2 - 20)
        ctx.fillStyle = 'white'
        ctx.font = '30px Griffy'
        ctx.fillText('TU AWELA ESTARIA ORGULLOSA klk :D', w / 2 - 280, h / 2 + 300)
    }

    return { draw, drawPlayer, drawGameOver }
}
