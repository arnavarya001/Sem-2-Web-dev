function create_cart(){
    let arr = [];
    
    let additem=(Element)=>{
        arr.push(Element);
    }

    let removeitem=(Element)=>{
        arr.pop(Element);
    }

    let items=(Element)=>{
        console.log(arr);
        
    }
    return{
         additem,
        removeitem,
        items
    };
}
let shop = create_cart();
shop.additem("shirt");
shop.items();
