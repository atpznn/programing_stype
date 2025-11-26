const readline = require('node:readline');
const keys = ['q', 'p', '/', 't', 'Y']
const textTestInput = `
[x][x][x][x][x][x][x][x][o][x][x]\n
[x][${keys[3]}][_][_][x][_][x][x][_][x][x]\n
[x][x][x][_][x][_][x][x][_][_][x]\n
[x][_][_][_][_][_][_][_][_][x][x]\n
[x][_][x][x][x][_][x][x][x][_][x]\n
[x][_][x][x][_][_][x][_][x][_][x]\n
[x][s][_][_][_][x][_][_][_][_][x]\n
[x][x][_][x][_][x][x][_][x][_][x]\n
[x][x][_][_][_][_][_][_][x][${keys[0]}][x]\n
[x][_][x][x][_][x][x][x][x][x][x]\n
[x][_][_][_][_][_][_][${keys[4]}][x][x][x]\n
[x][_][x][x][_][x][x][x][x][x][x]\n
[x][${keys[2]}][x][x][_][_][${keys[1]}][x][x][x][x]\n
[x][x][x][x][x][x][x][x][x][x][x]\n
`

function parseCell(row: string): string[] {
    if (row == '') return []
    const [cell, ...cells] = row.replace(']', ' ').split(' ').filter(x => x != '')
    if (!cells) return parseCell(cell)
    return [cell.replace('[', ''), ...parseCell(cells.join(''))]
}
function parseRow(rowData: string): string[][] {
    if (rowData == '') return []
    const [row, ...rows] = rowData.split('\n').filter(x => x != '')
    if (!rows) return [parseCell(row)]
    return [parseCell(row), ...parseRow(rows.join('\n'))]
}
function parseMapFormStringV2(data: string) {
    return parseRow(data)
}

function parseMapFormStringV1(mapData: string) {
    return mapData
        .split('\n')
        .filter(x => x != '')
        .reduce((mapPerRow, row) => {

            const cellEachRow = row
                .split(']')
                .filter(x => x != '')
                .reduce((mapPerCell, cell) => {
                    return [...mapPerCell, cell.replace('[', '')]
                }, [] as string[])

            return [...mapPerRow, cellEachRow]
        }, [] as string[][])
}

function renderCell(rowState: string[], direction: string): string {
    if (rowState.length == 0) return ""
    const [cell, ...cells] = rowState
    if (cell == 's') {
        return `|${direction}|${renderCell(cells, direction)}`
    }
    return `|${cell}|${renderCell(cells, direction)}`
}

function renderRow(rowState: string[][], direction: string): string {
    if (rowState.length == 0) return ""
    const [row, ...rows] = rowState
    return `${renderCell(row, direction)}\n${renderRow(rows, direction)}`
}

function renderMapV2(state: string[][], direction: string) {
    return renderRow(state, direction)
}
function renderMapV1(state: string[][], direction: string) {
    return state.reduce((rowRendered, row) => {
        return row.reduce((cellRendered, cell) => {
            if (cell == 's') {
                return cellRendered + `|${direction}|`
            }
            return cellRendered + `|${cell}|`
        }, rowRendered) + '\n'
    }, '')
}

// let getSomeKey = false
// const textRow = textTestInput.split('\n').filter(x => x != '')
// const stateGame: string[][] = []
// let direction = '>'
// let hasKey = false
// for (const row of textRow) {
//     const innerRowState = []
//     const cells = row.split(']')
//     for (const cell of cells) {
//         if (cell != '')
//             innerRowState.push(cell.replace('[', ''))
//     }
//     stateGame.push(innerRowState)
// }
// let textRender: string = ''
// for (const row of stateGame) {
//     for (const cell of row) {
//         if (cell == 's') {
//             textRender += `|${direction}|`
//         }
//         else {
//             textRender += `|${cell}|`
//         }
//     }
//     textRender += '\n'
// }
// const gameKey = keys[Math.floor(Math.random() * keys.length)]
// console.log(textRender)

let gameState = parseMapFormStringV2(textTestInput)
function findPlayerPosition(state: string[][]): [number, number] {
    return state.reduce((position, row, rowIndex) =>
        row.reduce((_position, cell, cellIndex) => {
            if (cell == 's') {
                return [rowIndex, cellIndex]
            }
            return _position
        }, position)
        , [0, 0] as [number, number])
}
function checkPositionIsNotOutOfArrayBound(position: [number, number], state: string[][]) {
    if (position[0] < 0) return false
    if (position[1] < 0) return false
    if (position[1] >= state[position[0]].length) return false
    if (position[0] >= state.length) return false
    return true
}
function moveNextPosition(playerPosition: [number, number], direction: string): [number, number] {
    if (direction == '^') return [playerPosition[0] - 1, playerPosition[1]]
    if (direction == 'v') return [playerPosition[0] + 1, playerPosition[1]]
    if (direction == '>') return [playerPosition[0], playerPosition[1] + 1]
    if (direction == '<') return [playerPosition[0], playerPosition[1] - 1]
    return playerPosition
}
function isWall(symbol: string) {
    return symbol == 'x'
}
function getSymbol(state: string[][], position: [number, number]) {
    return state[position[0]][position[1]]
}
function moveForward(state: string[][], direction: string) {
    const playerPosition = findPlayerPosition(state)
    const nextMovePosition = moveNextPosition(playerPosition, direction)
    if (!checkPositionIsNotOutOfArrayBound(nextMovePosition, state)) return state
    const nextSymbol = getSymbol(state, nextMovePosition)
    if (isWall(nextSymbol)) return state
    return state.reduce((stated, row, rowIndex) => {
        const stateCell = row.reduce((statedCell, cell, cellIndex) => {
            if (playerPosition[0] == rowIndex && playerPosition[1] == cellIndex) return [...statedCell, '_']
            if (nextMovePosition[0] == rowIndex && nextMovePosition[1] == cellIndex) return [...statedCell, 's']
            return [...statedCell, cell]
        }, [] as string[])
        return [...stated, stateCell]
    }, [] as string[][])

}
function controlCommand(input: string, direction: string) {
    return
}

function waitForSingleKeypress() {
    return new Promise(resolve => {
        if (process.stdin.isTTY) {
            process.stdin.setRawMode(true);
        }
        const onKeyPress = (key: string, data: any) => {
            process.stdin.removeListener('keypress', onKeyPress);
            if (process.stdin.isTTY) {
                process.stdin.setRawMode(false);
            }
            resolve({ key, data });
        };
        process.stdin.once('keypress', onKeyPress);
    }) as Promise<{ key: string, data: any }>;
}
readline.emitKeypressEvents(process.stdin);

let count = 0
async function gameLoop(state: string[][], direction: string, called: boolean) {
    // const { key, data } = await waitForSingleKeypress();
    // if (data && data.ctrl && data.name === 'c') {
    //     console.log('Exiting...');
    //     return
    // }
    count += 1

    const newState = moveForward(state, direction)
    console.log(renderMapV2(newState, direction))
    const memory = process.memoryUsage();
    const heapUsedMB = (memory.heapUsed / 1024 / 1024).toFixed(2);
    console.log(`Heap Used: ${heapUsedMB} MB ${count}`);
    gameLoop(newState, direction, true)
}
gameLoop(gameState, '>', false)
//         let playerPosition: [number, number] = [0, 0]
//         for (let rowIndex = 0; rowIndex < stateGame.length; rowIndex++) {
//             for (let cellIndex = 0; cellIndex <= stateGame[rowIndex].length; cellIndex++) {
//                 if (stateGame[rowIndex][cellIndex] == 's') {
//                     playerPosition = [rowIndex, cellIndex]
//                 }
//             }
//         }
//         let nextStepPosition: [number, number] = [playerPosition[0], playerPosition[1]]
//         if (key == 'w') {
//             if (direction != '^') {
//                 direction = '^'
//             }
//             else {
//                 nextStepPosition[0] -= 1
//             }
//         }
//         else if (key == 's') {
//             if (direction != 'v') {
//                 direction = 'v'
//             }
//             else {
//                 nextStepPosition[0] += 1
//             }
//         }
//         else if (key == 'd') {
//             if (direction != '>') {
//                 direction = '>'
//             }
//             else {
//                 nextStepPosition[1] += 1
//             }
//         }
//         else if (key == 'a') {
//             if (direction != '<') {
//                 direction = '<'
//             }
//             else {
//                 nextStepPosition[1] -= 1
//             }
//         }
//         if (nextStepPosition[0] < 0) {
//             nextStepPosition[0] += 1
//         }
//         else if (nextStepPosition[0] >= stateGame.length) {
//             nextStepPosition[0] -= 1
//         }
//         else if (nextStepPosition[1] >= stateGame[nextStepPosition[0]].length) {
//             nextStepPosition[1] -= 1
//         }
//         else if (nextStepPosition[1] < 0) {
//             nextStepPosition[1] += 1
//         }
//         let nextStepData = stateGame[nextStepPosition[0]][nextStepPosition[1]]
//         let finishGame = false
//         if (nextStepData != 'x') {
//             if (nextStepData == 'o') {
//                 if (hasKey) {
//                     finishGame = true
//                     stateGame[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     stateGame[playerPosition[0]][playerPosition[1]] = '_'
//                 }
//                 else {
//                     console.log('need a key')
//                 }
//             } else {
//                 if (keys.includes(nextStepData)) {
//                     getSomeKey = true
//                     if (gameKey == nextStepData) {
//                         hasKey = true
//                     }
//                     stateGame[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     stateGame[playerPosition[0]][playerPosition[1]] = '_'

//                 }
//                 else {

//                     stateGame[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     stateGame[playerPosition[0]][playerPosition[1]] = nextStepData
//                 }

//             }
//         }
//         else {
//             console.log('ahh ! hit the wall\n')
//         }
//         let textRender: string = ''
//         for (const row of stateGame) {
//             for (const cell of row) {
//                 if (cell == 's') {
//                     textRender += `|${direction}|`
//                 }
//                 else {
//                     textRender += `|${cell}|`
//                 }
//             }
//             textRender += '\n'
//         }
//         console.log(textRender)
//         if (finishGame) {
//             console.log('Congrate You Won!!');
//             process.exit();
//         }
//     }
// });