import formatBRL from "../utils/currency.js";
import askYesNo from "../utils/userConfirm.js";

//list cart
async function displayCart(userCart) {
    console.log("=========================\nWelcome to your cart!");
    console.log("Itens list:");
    for (let [index, item] of userCart.entries()) {
        console.log(`${index + 1}: ${item.name} - ${item.price} | ` +
                    `${item.quantity} | Subtotal: ${await formatBRL(item.subtotal())}`);
    }
}

//add item
async function addItem(userCart, item) {
    userCart.push(item);
}

//delete item
async function deleteItem(userCart, itemName) {
    const index = userCart.findIndex((item) => item.name === itemName);

    if(index !== -1){
        userCart.splice(index, 1);
    }

}

//remove item
async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    if(indexFound == -1){
        console.log("Index not found");
        return
    }
    
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
    }else{
        if(userCart[indexFound].quantity === 1){
            if(await askYesNo(`Only one item(${userCart[indexFound].name}) left. Delete it?`)){
                userCart.splice(indexFound, 1);
            }
        }
    }
}

//calc total
async function calculateTotal(userCart) {
    const total = userCart.reduce((total, item)=> total + item.subtotal(), 0);
    console.log("🛒 total: R$ " +  await formatBRL(total));
}

export {
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart,
}