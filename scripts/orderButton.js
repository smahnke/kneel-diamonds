import { placeOrder } from "./transientState.js"

const handleOrderPlacement = (clickEvent) => {
    if (clickEvent.target.id === "order-button") {
        console.log("Order Placed!")
        placeOrder()
    }
}

export const orderButton = () => {
    document.addEventListener("click", handleOrderPlacement)

    return `<button id='order-button'>Place Order</button>`
}