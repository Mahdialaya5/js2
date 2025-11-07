/*function max(arr) {
    return Math.max(...arr)
}

function min(arr) {
    return Math.min(...arr)
}*/

// 2 eme
function max(arr) {
   var max=arr[0]
   for (let i = 1; i < arr.length; i++) {
    if (arr[i]>max) {
        max=arr[i]
    }
    return max
   }
}
function min(arr) {
    var min=arr[0]
    for (let i = 1; i < arr.length; i++) {
     if (arr[i]<min) {
         min=arr[i]
     }
     return min
    }
 }
//console.log(max([-1,-5,-4,-3]));
//console.log(min([1,5,4,3]));


function sum(arr) {
      var sum=0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
//console.log(sum([1,5,9,7,5]));


function Filter(arr,condition) {
      var TAB=[]
    for (let i = 0; i < arr.length; i++) {
       if (arr[i]>condition) {
        TAB.push(arr[i])
        }
    }
    return TAB
}
console.log(Filter([1,5,9,7,6],5));
