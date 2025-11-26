
let Caches: any = {}
function fib(a: number): number {
    if (a == 0) return 1
    if (a == 1) return 1
    return Caches[`${a}`] ??= fib(a - 1) + fib(a - 2)
}

const maze = (Array.from({ length: 20, }, () => Array.from({ length: 20 }, () => ~~(Math.random() * 10))))

function findScoreWithMaze(maze: number[][]) {
    let _caches: any = {}
    console.log(maze.reduce((x, y) => y.reduce((a, b) => a + `|${b}|`, x) + '\n', ""))
    return function find(x: number, y: number): number {
        console.log(_caches)
        if (x < 0) return 0
        if (y < 0) return 0
        if (y >= maze.length) return 0
        if (x >= maze[y].length) return 0
        if (x == 0 && y == 0) return maze[0][0]
        if (_caches[`${x - 1},${y}`] == undefined) {
            _caches[`${x - 1},${y}`] = find(x - 1, y)
        }
        if (_caches[`${x},${y - 1}`] == undefined) {
            _caches[`${x},${y - 1}`] = find(x, y - 1)
        }
        const fromLeft = _caches[`${x - 1},${y}`]
        const fromAbove = _caches[`${x},${y - 1}`]
        const current = maze[y][x]
        return current + Math.max(fromAbove, fromLeft)
    }
}
console.log(findScoreWithMaze(maze)(19, 19))