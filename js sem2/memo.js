// function fact(n){
//     if(n<1)
//         return 1;
//     return n*fact(n-1);
// }
// // let ans = fact(10);
// // console.log(ans);

// // let ans1= fact(10);





// function memo(fn){
//     let cache ={};
//     return function(n){
//     if(cache[n]){
//         return cache[n];        //direct result from cache
//     }else{
//         cache[n]=fn(n);         //calculate and store in cache them return
//         return cache[n];
//     }
// }
// }
// let factorial=memo(fact);

// factorial(5);


//fibonacci 
function fibo(n){
    let arr =[0,1];
    for(let i = 2;i<n;i++){
        arr[i] = arr[i-1] + arr[i-2];

    }
    console.log(arr);

}
fibo(10);