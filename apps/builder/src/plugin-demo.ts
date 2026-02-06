// 计算器核心功能——计算方法、计算逻辑
// 1. 加法
const add = (a: number, b: number) => a + b
// 2. 减法
const subtract = (a: number, b: number) => a - b
// 3. 乘法
const multiply = (a: number, b: number) => a * b
// 4. 除法
const divide = (a: number, b: number) => a / b
// class Calculator {
//     add(a: number, b: number) {
//         return a + b
//     }
//     subtract(a: number, b: number) {
//         return a - b
//     }
//     multiply(a: number, b: number) {
//         return a * b
//     }
//     divide(a: number, b: number) {
//         return a / b
//     }
//     square(a: number) {
//         return a * a
//     }
//     squareRoot(a: number) {
//         return Math.sqrt(a)
//     }
// }

// const calculator = new Calculator()
// console.log(calculator.add(1, 2)) // 3
// console.log(calculator.subtract(3, 2)) // 1

type Rule = { name: string; fn: Function }
class Calculator {
    calcRules: Array<Rule> = []

    use(rule: { name: string; fn: Function }) {
        this.calcRules.push(rule)
    }

    calculate(name: string, ...args: any) {
        const rule = this.calcRules.find((rule) => rule.name === name)
        if (rule) {
            return rule.fn(...args)
        }
    }
}

const calculator = new Calculator()
calculator.use({ name: 'add', fn: add })
calculator.use({ name: 'subtract', fn: subtract })
calculator.use({ name: 'multiply', fn: multiply })
calculator.use({ name: 'divide', fn: divide })

// 平方的求法
calculator.use({ name: 'square', fn: (a: number) => a * a })

calculator.calculate('add', 1, 2) // 3
calculator.calculate('subtract', 3, 2) // 1
calculator.calculate('multiply', 2, 3) // 6
calculator.calculate('divide', 6, 2) // 3
