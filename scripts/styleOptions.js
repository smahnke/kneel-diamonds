import { setStyleOption, transientState } from "./transientState.js"

const handleStyleChoice = (event) => {
    // Make sure you change this condition if you named your inputs differently
    if (event.target.name === "style") {
        setStyleOption(parseInt(event.target.value))
        console.log("Selected style ID:", event.target.value);
        console.log("Current transient state:", transientState);
    }
}

export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json()

    document.addEventListener("change", handleStyleChoice)

    let html = `
        <div class="survey-input">
    `
    const stylesHTML = styles.map(
        (style) => {
            return `
                <input type="radio" name="style" value="${style.id}" /> ${style.style}
            `
        }
    )
    // Join the array of strings into a single string and add to our HTML
    html += stylesHTML.join("")

    html += `
        </div>
    `
    
    return html
}
