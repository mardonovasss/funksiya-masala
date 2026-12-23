// funksiya 6 - masala

function sumRange(A, B) {
let sum = 0;

    if (A > B) {
        return 0;
    }

    for (let i = A; i <= B; i++) {
        sum += i;
    }

    return sum;
}
console.log(sumRange(8, 10));