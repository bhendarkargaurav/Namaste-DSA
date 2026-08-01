let arr = [5, 2, 0, 3, 6, 5]

function sum(n) {
    let isOdd = arr [n] % 2 != 0;
    if(n==0) {
        return arr[n];
    }
    if(isOdd) {
        return arr[n] + sum(n-1);
    }
    else{
        return 0+ sum(n-1)
    }
}

console.log(sum(arr.length-1))