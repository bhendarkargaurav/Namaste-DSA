// sum of all numbers of array:
let arr = [1,2,0,4,5,6];
function sum(n){
    if(n==0) {
        return arr[n];
    }
    return arr[n] + sum(n-1)
   
}

console.log(sum(arr.length-1))