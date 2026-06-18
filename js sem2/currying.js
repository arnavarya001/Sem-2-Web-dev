// Normal Function
// function add(a, b) {
//     return a + b;
// }
// console.log(add(2, 3)); 

// // Function Currying
// function add(a) {           //returing funtion under function is curring
//     return function(b){
//         return function(c){
//             return function(d){
//                 return a+b +c+d;
//             }
//         }
//     }
// }


// console.log(add(4)(2)(2)(3));



// add();
// add(1)(2);
// add(2)(2);
// add(2)(1)(1);
// add(3)(2)(4)(5);

let add=(num) =>{
    if(!num){
        return 0;
        }
    else{
        return function helper(v){
            //base case
            if(!v){
                return num;  
            }   
            //recursive case
            num +=v;
            return helper;       
        }
    }
}

// add(1)();
console.log(add(1)(2)());




