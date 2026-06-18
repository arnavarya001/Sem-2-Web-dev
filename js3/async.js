// await fun()  //we can not use await without async function. 

// const { log } = require("async");

// //if there is no async function then we can not use await keyword.
// async function fun() {
    
// }


// const p = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("done");
//     }, 2000);
// });
// console.log("start");
// async function fun2() {
//     console.log("aysnc start");
//     const response = await p; //await will wait for the promise to resolve and then it will return the value of the promise.
//     console.log(response);
//     console.log("async end");
// }   
// fun2();
// console.log("end");

// //output will be
// // start
// // async start
// // end
// // done
// // async end

// // Explanation:
// // 1. The code starts by creating a new Promise `p` that resolves with the value "done" after 2 seconds.
// // 2. It then logs "start" to the console.
// // 3. The `fun2` function is defined as an async function, which allows it to use the `await` keyword.
// // 4. Inside `fun2`, it logs "async start" to the console, then waits for the promise `p` to resolve using `await`. Once the promise resolves, it stores the resolved value in the variable `response`.
// // 5. It then logs the value of `response` (which is "done") and "async end" to the console.
// // 6. Finally, `fun2` is called, and "end" is logged to the console immediately after calling `fun2`, demonstrating that the code continues to execute while waiting for the promise to resolve.


//2.
console.log("start");
const p1 = new Promise((resolve, reject) => { 
    setTimeout(() => {  
        resolve("p1")

        }, 2000);   
});
const p2 = new Promise((resolve, reject) => { 
    setTimeout(() => {  
        resolve("p2")
        //reject ("p2 rejected")
        }, 1000);   
});
async function fun() {
    const response = await p1;
    return response;
 }
const ans = fun();
ans.then((data) => 
    console.log(data)).catch((err) => {
        console.log(err);
});

//output will be
// start            
// p1
// Explanation:                     
// 1. The code starts by logging "start" to the console.
// 2. Two promises, `p1` and `p2`, are created. `p1` resolves with "p1" after 2 seconds, while `p2` resolves with "p2" after 1 second.
// 3. The `fun` function is defined as an async function that awaits the resolution of `p1` and returns its value.
// 4. The `fun` function is called, and its returned promise is stored in the variable `ans`.
// 5. The `then` method is used to log the resolved value of `ans` (which will be "p1") to the console, while the `catch` method is set up to log any potential errors (though in this case, there are none).
// 6. The output will show "start" immediately, followed by "p1" after 2 seconds, demonstrating that the code continues to execute while waiting for the promise to resolve.