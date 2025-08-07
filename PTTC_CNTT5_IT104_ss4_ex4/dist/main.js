"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function handleUnion(value) {
    if (typeof value === "string") {
        console.log(`${value.length} ky tu`);
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("So chan");
        }
        else {
            console.log("So le");
        }
    }
}
handleUnion(10);
handleUnion(15);
//# sourceMappingURL=main.js.map