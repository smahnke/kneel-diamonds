// Set up the transient state data structure and provide initial values
export const transientState = {
    styleId: 0,
    price: 0,
    sizeId: 0,
    metalId: 0
}

// Functions to modify each property of transient state
export const setMetalOption = (chosenMetal) => {
    transientState.metalId = chosenMetal
}

export const setStyleOption = (chosenStyle) => {
    transientState.styleId = chosenStyle
}

export const setPriceOption = (chosenPrice) => {
    transientState.price = chosenPrice
}

export const setCaretOption = (chosenSize) => {
    transientState.sizeId = chosenSize
}

// Function to convert transient state to permanent state
export const placeOrder = async () => {
    /*
        Add the required keys to the object below that are
        needed for a POST operation.
    */
    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transientState)
    }

    // Send the transient state to your API
    const response = await fetch("http://localhost:8088/orders", postOptions)

    // Dispatch a custom event when the order is complete
    const newOrderEvent = new CustomEvent("newOrderCreated")
    document.dispatchEvent(newOrderEvent)
}