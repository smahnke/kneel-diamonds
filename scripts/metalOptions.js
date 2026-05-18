import { setMetalOption, transientState } from "./transientState.js"

const handleMetalChoice = (event) => {
    // Make sure you change this condition if you named your inputs differently
    if (event.target.name === "metal") {
        setMetalOption(parseInt(event.target.value))
        console.log("Selected metal ID:", event.target.value);
        console.log("Current transient state:", transientState);
    }
}

export const MetalOptions = async () => {
    const response = await fetch("http://localhost:8088/metals")
    const metals = await response.json()

    document.addEventListener("change", handleMetalChoice)

let html = `
        <div class="survey-input">
    `
    const metalsHTML = metals.map(
        (metal) => {
            return `
                <input type="radio" name="metal" value="${metal.id}" /> ${metal.metal}
            `
        }
    )
    // Join the array of strings into a single string and add to our HTML
    html += metalsHTML.join("")

    html += `
        </div>
    `
    
    return html
}