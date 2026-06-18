// function display(a,b){
//     console.log(a);
//     console.log(b);
//    let ans = a(2);
//    console.log(ans);
   
// }
// // display(2,3);

// let x = (k) =>{
//     console.log("mirai");
//     console.log("school");
//     return k*k;
// }
// let y = 45;
// display(x,y);




// function outer (){
//     let a =90;
//     let inner = () =>{
//         console.log("hi");
//         console.log("bye");
//     };
//     return inner;
// }
// //outer - higher order function
// let ans = outer();
// console.log(outer);



// function display(){
//     //display - higher order function , a => callback function
//    let a =90;
//    let b = 10;
//    let sum = () =>{
//     console.log(a+b);
//     return a+b;
//    }
//    return sum;
// }
// let ans =  display();
// console.log(ans);

console.log(add(10, 20));

var add = function(a, b) {
  return a + b;
};
