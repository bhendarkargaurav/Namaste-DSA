// sum of previous two number
// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144
let n = 8;   // n=8 is a place what the fib number at the place 8 index
function fib(n) {
    if(n<=1) return n;
    return fib(n-1) + fib(n-2);
}

console.log(fib(n));