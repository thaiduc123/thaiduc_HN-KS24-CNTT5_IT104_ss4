"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let listProduct = [
    {
        id: "001",
        name: "Áo sơ mi",
        price: 300000,
        discount: 37,
        category: {
            id: "001",
            name: "Thời trang nam",
        },
    },
    {
        id: "002",
        name: "Quần",
        price: 500000,
        discount: 29,
        category: {
            id: "001",
            name: "Thời trang nam",
        },
    },
    {
        id: "003",
        name: "Váy",
        price: 450000,
        discount: 15,
        category: {
            id: "002",
            name: "Thời trang nữ",
        },
    },
];
function getFinalPrice(product) {
    if (product.discount !== undefined) {
        let discountAmount = (product.price * product.discount) / 100;
        return product.price - discountAmount;
    }
    return product.price;
}
for (const product of listProduct) {
    console.log(`Tên: ${product.name}\nGiá gốc: ${product.price.toLocaleString()} VND\nGiá sau giảm: ${getFinalPrice(product).toLocaleString()} VND\nDanh mục: ${product.category.name}\n`);
}
//# sourceMappingURL=main.js.map