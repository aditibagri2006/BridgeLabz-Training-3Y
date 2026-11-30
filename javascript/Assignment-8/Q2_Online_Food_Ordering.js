// Q2. Online Food Ordering (map + Error Handling)

const menu = [
    { name: "Burger", price: 120 },
    { name: "Pizza", price: 250 },
    { name: "Pasta", price: 180 },
    { name: "Fries", price: 90 }
];

function calculateBill(orderItems) {
    // Find each ordered item and collect its price using map().
    const prices = orderItems.map(itemName => {
        const menuItem = menu.find(item =>
            item.name.toLowerCase() === itemName.toLowerCase()
        );

        if (!menuItem) {
            throw new Error(`"${itemName}" is not available on the menu.`);
        }

        return menuItem.price;
    });

    return prices.reduce((total, price) => total + price, 0);
}

try {
    const order = ["Burger", "Pasta", "Fries"];
    console.log("Order:", order.join(", "));
    console.log("Total bill: Rs.", calculateBill(order));
} catch (error) {
    console.error("Unable to place order:", error.message);
}

try {
    const invalidOrder = ["Pizza", "Sushi"];
    console.log("Total bill: Rs.", calculateBill(invalidOrder));
} catch (error) {
    console.error("Unable to place order:", error.message);
}
