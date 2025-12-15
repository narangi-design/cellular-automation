
export default function createCanvasGrid(grid: GridDef) {
    const canvas = document.createElement("canvas") as HTMLCanvasElement
    const ctx = canvas.getContext("2d")!

    canvas.width = grid.width
    canvas.height = grid.height
    canvas.style.border = "1px solid black"

    ctx.translate(0.5, 0.5) // https://stackoverflow.com/a/13294650/1762224

    ctx.beginPath()
    ctx.lineWidth = 1
    ctx.strokeStyle = "red"

    const offsetX = Math.floor(grid.width / grid.cols)
    const offsetY = Math.floor(grid.height / grid.rows)

    for (let x = offsetX; x < grid.width; x += offsetX) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, grid.height)
    }

    for (let y = offsetY; y < grid.height; y += offsetY) {
        ctx.moveTo(0, y)
        ctx.lineTo(grid.width, y)
    }

    ctx.stroke()

    return canvas
}