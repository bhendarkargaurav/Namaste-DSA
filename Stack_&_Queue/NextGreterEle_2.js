// // next greater element 2- advance having circular problem


// var NGE2 = function(nums) {
//     let arr = [...nums, ...nums];
//     let n = arr.length;

//     let stack = [];
//     let ans = Array(n).fill(-1);
//     stack.push(arr[n-1]);

//     for(let i=n-2; i>=0; i--) {
//         while(stack.length) {
//             let top = stack[stack.length-1];

//             if(arr[i] < top) {
//                 ans[i] = top;
//                 break;
//             }
//             else {
//                 stack.pop();
//             }
//         }
//         stack.push(arr[i]);
        
//     }
//     return ans.slice(0, n/2);
// };

// // test
// let nums = [1,2,3,4,3];
// let a = NGE2(nums);
// console.log(a);







// 2nd upproch: withough doubling the arrr. we are playing with the indexes here.
// next greater element 2- advance having circular problem


var NGE2 = function(arr) {
    let n = arr.length;
    let stack = [];
    let ans = Array(n).fill(-1);
    stack.push(arr[n-1]);

    for(let i=(2*n)-2; i>=0; i--) {
        while(stack.length) {
            let top = stack[stack.length-1];
            if(arr[i%n] < top) {
                ans[i%n] = top;
                break;
            }
            else{
                stack.pop();
            }
        }
        stack.push(arr[i%n]);
    }
    return ans.slice(0,n);
};

// test
let nums = [1,2,3,4,3];
let a = NGE2(nums);
console.log(a);