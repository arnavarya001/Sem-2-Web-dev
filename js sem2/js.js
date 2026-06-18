// function max(a,b){
//   if(a<b){
//     return a;
//   }
//   else{
//     return b;
//   }
//   if(a == b ){
//     return("same number");
//   }
 
// }
// max(5,6);



// function prime(n) {
//     for (let i = 2; i < n - 1; i++) {

//         if (n % i == 0) {
//             return false;

//         }
//     }
//     return true;
// }
// console.log(prime(2));


//Hoisting

// console.log(a);
// if(true){
//   var a =90;
// console.log(a);
// }
// console.log(a);
//  display();




//  display();
// function display(){
//   // var a; ud
//   console.log(a);
//   var a =90;
//   a++;
//   console.log(a);

// }
// if(true){
//   var b =78;
// }
// console.log(b);



//   var a =90
// function display(){
//   console.log(a);
//   var a =90;
// console.log(a);
// }
//   var a =40;
// display();
// console.log(a);



// let a =90;
// function display(){
//   console.log(a);
//   a++;
// }
// display();
//   console.log(a);


//we can write return like this
  let display=(a,b) => a+b;   //default return 
  let ans = display(2,3);
  console.log(ans);
  



  