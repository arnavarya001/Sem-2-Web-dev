function PlaceOrder(productId,cb) {
    console.log("Placing order...");
    setTimeout(() => {
        let order = { id: productId, status: "placed" };
        cb(order,ShipOrder)
    }, 1000);
}

function ProcessPayment(order,cb) {
    console.log("Processing payment...");
    setTimeout(() => {
        order.status = "paid";
        order.transactionId = "TXN" + Date.now();
        cb(order)
        
    }, 2000);
}

function ShipOrder(order) {
    console.log("Shipping order...");
    setTimeout(() => {
        order.status = "shipped";
        order.trackingId = "TRACK" + Math.random().toString(36).substr(2, 9);
        console.log("order shipped",order);
        
    }, 1500);
}
PlaceOrder("KEREKBR",ProcessPayment)
// pass the required paramaeter in function and write the calling of functions such that it will run synchronously



// function OrderFood(item, cb) {
//   console.log("Order placed");
//   setTimeout(() => {
//     console.log("Order confirmed");
//     cb(item,DeliverFood)
//   }, 1000);
// }

// function CookFood(item,cb) {
//   console.log("Cooking starts");
//   setTimeout(() => {
//     console.log("Cooking complete");
//     let cookedItem = "Cooked " + item;
//     cb(cookedItem);
//   }, 2000);

// }

// function DeliverFood() {
//   console.log("Delivery started");
//   setTimeout(() => {
//     console.log("Delivered");
//     let deliveryStatus = cookedItem + " - Delivered at your door";
//     console.log(deliveryStatus);
//   }, 1500);
// }

// OrderFood("panner", CookFood);