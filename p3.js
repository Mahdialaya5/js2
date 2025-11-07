function Factorial(n) {
    var res=1
    if (n==0) {
        return 0
    }
   for (let i = 1; i <= n; i++) {
       
         res *=i
    }
    return res
}
//console.log(Factorial(4));

function Prime(n) {

    if (n=1) {
        return false
    }
   for (let i = 2; i<n/2; i++) { 
        if (n%i==0) {
            return false 
        } 
     }
     return true
}
//console.log(Prime(3));

function Fibonacci(n) {
    var arr=[]
    if (n==1) {
        arr.push(0)
    }
    arr.push(0)
    arr.push(1)
    
    if (n==2) {
       return arr
    }
    for (let i = 2; i<n; i++) {
       arr[i]=arr[i-2]+arr[i-1]
    }
  return arr
}
console.log(Fibonacci(9));