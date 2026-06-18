// Reference types - Objects, Array, Function

// let course = {
//     title:"HH",
//     description:"project",
//     rating:3
// }; 

// console.log(course);
// console.log(typeof(course));

// console.log(course.title);
// console.log(course['title']);

// console.log(course.description);
// console.log(course['description']);

// //value type
// let x = "ekansh";
// let y = x;
// x = "arnav";
// console.log( x); 
// console.log(y);

// //refernce type
// let p = {name:"salman"};
// let q = p;
// p.name = "khan";
// console.log(p); 
// console.log(q);


// //Array
// let array = ['abc','cde','fgh',7,null,true];
// console.log(array[0]);
// console.log(array[1]);
// console.log(array[2]);
// console.log(array[3]);
// console.log(array[4]);
// console.log(array[5]);
// console.log(array); 
// console.log(typeof(array)); // arrays are objects



//function


// createCourse(' dssa');
// console.log(f);

// function createCourse(coursename){
// console.log('creating'+ coursename);
// }
// var f = 21;
// console.log(f);

// createCourse(' ddf');
// createCourse(' dfd');


// Execution context//
//1. memory phase - variable enviroment
//2. code phase - thread of execution

//hosting - access the variables and functions before initializing them

// var is initialize with undefined vs let and const are not
// var is Globle Scope let and const are not
//let , const, var
// in case of var and const u get refernce error
//globle => var => undefined 
// const and let are block scoped


// console.log(this.a);        //undefined
// console.log(window.a);      //undefined
// console.log(a);             //undefined

// var a = 10; 

// console.log(a);             //10
// console.log(this.a);        //10
// console.log(window.a);      //10
// console.log(window);            
// console.log(this == window);    //true


// {
//     let a = 10;
//     const b = 20;       //block- { }
//     var c = 30;
// console.log(a);    
// console.log(b);
// console.log(c);
// }
// console.log(a);     //not print
// console.log(c);     //30


//lexial scope
// function are called First Class Citizens

// function hello() {
//     let x = 10;         //10
//     console.log(x); 
// }
// let x = 100;            //100
// hello();

//memory allocated for function
// function add(a,b){

//     return a + b;
// }
// console.log(add);
// console.log(add(2,3));      //5

// //memory allocated for variable
// let sum = function (a,b){

//     return a + b;
// }
// console.log(sum);   
// console.log(sum(2,3));      //5

//     //for subtract
//     let diff = function (a,b){          //instead of writing function use this =>
//         return a - b;
//     }

//     //  let diff = (a,b) => a+b;     //instead of writing function use this =>
//     //     
//     // 
//     function operate(operationFun,a,b){     //this is high order function. 
//         return operationFun(a,b);
//     }
//     console.log(operate(diff,2,4));   //-2


//Function + Lexical Scope = Closure
//  let a = 10;
// function outer() {
// a = 100;
// function inner() {
// console.log(a);
// }
// return inner;
// }

// let returnedFunVar = outer();
//  a = 20;
//  a = 90;
// console. log(returnedFunVar);
// returnedFunVar();


// function outer(){
//     let count = 0 ;
//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }

// let incrementCounter = outer();
// incrementCounter();
// incrementCounter();
// incrementCounter();


//Call back - a function which is to be executed after another function has finished execution
// function fetchData(callback){
//     setTimeout(() =>{
//         let data = 'fetchData';
//          callback(data,'server error');
//     },5000);
// }

// function handleData(data,error){
//     if(error){
//         console.error(error);
//     }else{
//         console.log(data);
//     }

// }
// console.log('start');
// fetchData(handleData);


//Problems - Callback Hell, Pyramid of Doom
// asyncOperation1(arg1, (result) => {
//     asyncOperation2(result, (result2) => {
//         asyncOperation3(result2, (result3) => {
//             //More nested  callbacks
//             asyncOperation4(result3, (result4) => {
//                 //and so on...
//             })
//         })

//     })
// })

//proises - object
// states - pending , fullfilled,  rejected

function getData(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            resolve('data fetched');   
            //   reject('server error');   //server error 
        },5000);
    });
} 
// getData()
//     .then(result =>{
//         console.log(result);
//     })
//     .catch(error =>{
//         console.error(error);
//     })  

// we can write this instead of upper one 

    // async function fetchData(){
    //     try{
    //         const result = await getData();
    //         console.log(result);
    //     }catch (error){
    //         console.error(error);
    //     }
    // }
    // fetchData();

    //MAP
    // const nums = [1,2,3,4,5];
    // console.log(nums);
    // const doubledNums = nums.map((num) => 2*num);
    // console.log(doubledNums);

//filter
    //  const nums = [1,2,3,4,5];
    // console.log(nums);
    // const evens = nums.filter((num) => num%2 == 0);
    // console.log(evens);

//reduce
//   const nums = [1,2,3,4,5];
//     console.log(nums);
//     const product = nums.reduce((accumulator,num) => accumulator * num,1);
//     console.log(product);
