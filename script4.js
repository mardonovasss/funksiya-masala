// funksiya 4 - masala 

function numberOfRoots(A, B, C) {
let D = B ** 2 - 4 * A * C;

    if (D > 0) {
        return 2;
    } else if (D === 0) {
        return 1;
    } else {
        return 0;
    }
}

console.log(numberOfRoots(1, -6, 9));