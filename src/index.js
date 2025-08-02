import createItem from "./services/item.js";
import * as cartServices from "./services/cart.js"

const myCart = [];

const item1 = await createItem("Deck Rakdos", 120.30, 3);
const item2 = await createItem("deck Izzet", 180.60, 2);
const item3 = await createItem("deck de Phyrexia", 356.99, 6);

await cartServices.addItem(myCart, item1);
await cartServices.addItem(myCart, item2);
await cartServices.addItem(myCart, item3);

await cartServices.removeItem(myCart, item2);
await cartServices.removeItem(myCart, item2);


await cartServices.displayCart(myCart);
await cartServices.calculateTotal(myCart);