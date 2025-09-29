num=prompt('Enter a num ')
arr=[];
for(i=1;i<=num;i++){
    arr[i-1]=i
}
console.log(arr)
let sum = arr.reduce((res,curr)=>{
    return res+curr;
})
console.log(sum)
let mul = arr.reduce((res,curr)=>{
    return res*curr;
})
console.log(mul)