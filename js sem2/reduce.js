// let arr =[1,2,3,4,56,64];
// let ans = arr.reduce((acc,Element,index,arr)=>{
//     // acc=acc+Element;
//     acc +=Element;
//     return acc;
// },0);
// console.log(ans);


//find max
let arr = [10,2,3,4,6,23,12];
let max = arr.reduce((acc,Element)=>{
    if(Element>acc){
        return Element;
    }
    else{
        return acc;
    }
},arr[0]);
console.log(max);
