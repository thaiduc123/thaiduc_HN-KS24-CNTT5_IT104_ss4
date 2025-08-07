"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function prime(n) {
    if (n < 2 || !Number.isInteger(n))
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }
    return true;
}
function processInput(input) {
    if (typeof input === "string") {
        let digit = true;
        for (let i of input) {
            if (i < "0" || i > "9") {
                digit = false;
                break;
            }
        }
        if (digit) {
            let num = Number(input);
            console.log(num * num);
        }
        else {
            let letterCount = 0;
            for (let i of input) {
                if ((i >= "a" && i <= "z") || (i >= "A" && i <= "Z")) {
                    letterCount++;
                }
            }
            console.log(`${letterCount} ký tự chữ cái`);
        }
    }
    else if (typeof input === "number") {
        if (prime(input)) {
            console.log("Là số nguyên tố");
        }
        else {
            console.log("Không phải số nguyên tố");
        }
    }
    else if (typeof input === "boolean") {
        console.log(input
            ? "Giá trị là true - tiến hành xử lý"
            : "Giá trị là false - dừng xử lý");
    }
}
processInput("123");
processInput(7);
processInput(true);
//# sourceMappingURL=main.js.map