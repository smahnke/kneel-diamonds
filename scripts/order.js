// export const ordersList = async () => {
//     // Fetch orders AND reference data
//     const [ordersResponse, metalsResponse, stylesResponse] = await Promise.all([
//         fetch("http://localhost:8088/orders"),
//         fetch("http://localhost:8088/metals"),
//         fetch("http://localhost:8088/styles")
//     ])

//     const orders = await ordersResponse.json()
//     const metals = await metalsResponse.json()
//     const styles = await stylesResponse.json()

//     let html = `<div id='order-submission'>`
    
//     const ordersHTML = orders.map((order) => {
//         let metalName = "Unknown"
//         let styleName = order.style

//         // Find the metal by ID
//         for (const metal of metals) {
//             if (metal.id === order.metal) {
//                 metalName = metal.metal
//                 break
//             }
//         }
//         for (const style of styles) {
//             if (style.id === order.style) { 
//             styleName = style.style
//             break
//             }
//         }

//         return `
//             <article class="order">
//                 <h2>Order ${order.id}</h2>
//                 <p>Metal: ${metalName}</p>
//                 <p>Size: ${order.carets} carets</p>
//                 <p>Style: ${styleName}</p>
//             </article>
//         `
//     })

//     html += ordersHTML.join("")
//     html += `</div>`
    
//     return html
// }

export const ordersList = async () => {
    // Fetch the submissions with expanded orders data
    const response = await fetch("http://localhost:8088/orders?_expand=metal&_expand=style&_expand=size")
    const orders = await response.json()

    let html = `
        <div id='order-submission'>
    `
    
    // Generate HTML for each order using .map()
    const ordersHTML = orders.map(
        (order) => {
            const orderPrice = order.metal.price + order.style.price + order.size.price
            return `
                <article class="order">
                    <h2>Order ${order.id} Cost $${orderPrice}</h2>
                    <p>Metal: ${order.metal.metal}</p>
                    <p>Size: ${order.size.carets} caret(s)</p>
                    <p>Style: ${order.style.style}</p>
                </article>
            `
        }
    )

    // Join the array of strings into a single string and add to our HTML
    html += ordersHTML.join("")
    
    html += `
        </div>
    `
    
    return html
}