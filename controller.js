// Array to store all orders
let orders = [];

// Function to add order
function addOrder() {
    let item = document.getElementById("item").value;
    let qty = document.getElementById("qty").value;

    let newOrder = new Order(item, qty);
    orders.push(newOrder);

    document.getElementById("output").innerHTML = "Order Added!";
}

// Function to view orders
function viewOrder() {
    if (orders.length === 0) {
        document.getElementById("output").innerHTML = "No Orders Found!";
        return;
    }

    let result = "Order History:<br>";

    for (let i = 0; i < orders.length; i++) {
        result += "Order " + (i + 1) + ": ";
        result += "Item: " + orders[i].item + ", ";
        result += "Quantity: " + orders[i].qty + "<br>";
    }

    document.getElementById("output").innerHTML = result;
}