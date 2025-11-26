// const readline = require('node:readline');
// const keys = ['q', 'p', '/', 't', 'Y']
// const textTestInput = `
// [x][x][x][x][x][x][x][x][o][x][x]\n
// [x][${keys[3]}][_][_][x][_][x][x][_][x][x]\n
// [x][x][x][_][x][_][x][x][_][_][x]\n
// [x][_][_][_][_][_][_][_][_][x][x]\n
// [x][_][x][x][x][_][x][x][x][_][x]\n
// [x][_][x][x][_][_][x][_][x][_][x]\n
// [x][s][_][_][_][x][_][_][_][_][x]\n
// [x][x][_][x][_][x][x][_][x][_][x]\n
// [x][x][_][_][_][_][_][_][x][${keys[0]}][x]\n
// [x][_][x][x][_][x][x][x][x][x][x]\n
// [x][_][_][_][_][_][_][${keys[4]}][x][x][x]\n
// [x][_][x][x][_][x][x][x][x][x][x]\n
// [x][${keys[2]}][x][x][_][_][${keys[1]}][x][x][x][x]\n
// [x][x][x][x][x][x][x][x][x][x][x]\n
// `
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
// readline.emitKeypressEvents(process.stdin);
// process.stdin.setRawMode(true);
// process.stdin.on('keypress', (key, data) => {
//     if (data.ctrl && data.name === 'c') {
//         console.log('Exiting...');
//         process.exit();
//     } else {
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