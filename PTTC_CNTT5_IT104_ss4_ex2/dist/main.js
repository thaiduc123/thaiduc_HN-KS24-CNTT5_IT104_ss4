"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let scores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sum = 0;
for (let score of scores) {
    sum += score;
}
let avg = sum / scores.length;
console.log("Điểm trung bình:", avg.toFixed(2));
//# sourceMappingURL=main.js.map