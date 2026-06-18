// // api call using fetch => to send request to the server and get response from the server.
// fetch("https://jsonplaceholder.typicode.com/posts").then((res) => {
//     // console.log(res);
//     res.json().then((data) => {
//         console.log(data);
//     })
// }).catch((err) => {
//     console.log(err);
    
// })



// async function fun() {
//     try {
//         const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data = await res.json();
//         console.log(data);
//     } catch (err) {
//         console.log(err);
//     }
// }

//using async function
async function fun(){
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await res.json()
    console.log(data);
    
}