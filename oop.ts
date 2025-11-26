// const readline = require('node:readline');
// class GameState {
//     keys = ['q', 'p', '/', 't', 'Y']
//     gameKey = keys[Math.floor(Math.random() * keys.length)]
//     state: string[][]
//     hasKey = false
//     getSomeKey = false
//     isFinish = false
//     direction = '>'
//     constructor(gameMap: string) {
//         this.state = this.parseMap(gameMap)
//     }
//     parseMap(gameMap: string): string[][] {
//         const stateGame: string[][] = []
//         const textRow = gameMap.split('\n').filter(x => x != '')
//         for (const row of textRow) {
//             const innerRowState = []
//             const cells = row.split(']')
//             for (const cell of cells) {
//                 if (cell != '')
//                     innerRowState.push(cell.replace('[', ''))
//             }
//             stateGame.push(innerRowState)
//         }
//         return stateGame
//     }
// }

// class GameEngine {
//     gameState: GameState
//     constructor(game: GameState) {
//         this.gameState = game
//     }
//     isFinish() {
//         return this.gameState.isFinish
//     }
//     controlCommand(input: string) {
//         if (input == 'w') {
//             if (this.gameState.direction != '^') {
//                 this.gameState.direction = '^'
//             }
//             else {
//                 this.moveForward()
//             }
//         }
//         else if (input == 's') {
//             if (this.gameState.direction != 'v') {
//                 this.gameState.direction = 'v'
//             }
//             else {
//                 this.moveForward()
//             }
//         }

//         if (input == 'd') {
//             if (this.gameState.direction != '>') {
//                 this.gameState.direction = '>'
//             }
//             else {
//                 this.moveForward()
//             }
//         }

//         if (input == 'a') {
//             if (this.gameState.direction != '<') {
//                 this.gameState.direction = '<'
//             }
//             else {
//                 this.moveForward()
//             }
//         }

//     }
//     moveForward() {
//         let playerPosition: [number, number] = [0, 0]
//         for (let rowIndex = 0; rowIndex < this.gameState.state.length; rowIndex++) {
//             for (let cellIndex = 0; cellIndex <= this.gameState.state[rowIndex].length; cellIndex++) {
//                 if (this.gameState.state[rowIndex][cellIndex] == 's') {
//                     playerPosition = [rowIndex, cellIndex]
//                 }
//             }
//         }
//         let nextStepPosition: [number, number] = [playerPosition[0], playerPosition[1]]
//         if (this.gameState.direction == '^') {
//             nextStepPosition[0] -= 1
//         }
//         else if (this.gameState.direction == 'v') {
//             nextStepPosition[0] += 1
//         }
//         else if (this.gameState.direction == '>') {
//             nextStepPosition[1] += 1
//         }
//         else if (this.gameState.direction == '<') {
//             nextStepPosition[1] -= 1
//         }

//         if (nextStepPosition[0] < 0) {
//             nextStepPosition[0] += 1
//         }
//         else if (nextStepPosition[0] >= this.gameState.state.length) {
//             nextStepPosition[0] -= 1
//         }
//         else if (nextStepPosition[1] >= this.gameState.state[nextStepPosition[0]].length) {
//             nextStepPosition[1] -= 1
//         }
//         else if (nextStepPosition[1] < 0) {
//             nextStepPosition[1] += 1
//         }

//         let nextStepData = this.gameState.state[nextStepPosition[0]][nextStepPosition[1]]
//         let finishGame = false
//         if (nextStepData != 'x') {
//             if (nextStepData == 'o') {
//                 if (this.gameState.hasKey) {
//                     finishGame = true
//                     this.gameState.state[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     this.gameState.state[playerPosition[0]][playerPosition[1]] = '_'
//                 }
//                 else {
//                     console.log('need a key')
//                 }
//             } else {
//                 if (keys.includes(nextStepData)) {
//                     this.gameState.getSomeKey = true
//                     if (this.gameState.gameKey == nextStepData) {
//                         this.gameState.hasKey = true
//                     }
//                     this.gameState.state[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     this.gameState.state[playerPosition[0]][playerPosition[1]] = '_'

//                 }
//                 else {

//                     this.gameState.state[nextStepPosition[0]][nextStepPosition[1]] = 's'
//                     this.gameState.state[playerPosition[0]][playerPosition[1]] = nextStepData
//                 }

//             }
//         }
//         else {
//             console.log('ahh ! hit the wall\n')
//         }
//         console.log(this.renderMap())
//         if (finishGame) {
//             this.gameState.isFinish = true
//         }
//     }
//     renderMap() {
//         let textRender: string = ''
//         for (const row of this.gameState.state) {
//             for (const cell of row) {
//                 if (cell == 's') {
//                     textRender += `|${this.gameState.direction}|`
//                 }
//                 else {
//                     textRender += `|${cell}|`
//                 }
//             }
//             textRender += '\n'
//         }
//         return textRender
//     }
//     turnLeft() {
//         if (this.gameState.direction == '>') {
//             this.gameState.direction = '^'
//         }
//         else if (this.gameState.direction == '^') {
//             this.gameState.direction = '<'
//         } else if (this.gameState.direction == '<') {
//             this.gameState.direction = 'v'
//         } else if (this.gameState.direction == 'v') {
//             this.gameState.direction = '>'
//         }
//     }
//     turnRight() {
//         if (this.gameState.direction == '>') {
//             this.gameState.direction = 'v'
//         }
//         else if (this.gameState.direction == 'v') {
//             this.gameState.direction = '<'
//         } else if (this.gameState.direction == '<') {
//             this.gameState.direction = '^'
//         } else if (this.gameState.direction == '^') {
//             this.gameState.direction = '>'
//         }
//     }
// }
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

// const gameEngine = new GameEngine(new GameState(textTestInput))
// console.log(gameEngine.renderMap())
// readline.emitKeypressEvents(process.stdin);
// process.stdin.setRawMode(true);
// process.stdin.on('keypress', (key, data) => {
//     if (data.ctrl && data.name === 'c') {
//         console.log('Exiting...');
//         process.exit();
//     } else {
//         gameEngine.controlCommand(key)
//         if (gameEngine.isFinish()) {
//             console.log('you won!')
//             process.exit();
//         }
//     }
// });