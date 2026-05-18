import { setCaretOption, transientState } from "./transientState.js"

const handleSizeChoice = (event) => {
    // Make sure you change this condition if you named your inputs differently
    if (event.target.name === "carets") {
        setCaretOption(parseInt(event.target.value))
        console.log("Selected size ID:", event.target.value);
        console.log("Current transient state:", transientState);
    }
}

export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    document.addEventListener("change", handleSizeChoice)

        let html = `
            <div class="survey-input">
        `
        const sizesHTML = sizes.map(
            (size) => {
                return `
                    <input type="radio" name="carets" value="${size.id}" /> ${size.carets}
                `
            }
        )
        // Join the array of strings into a single string and add to our HTML
        html += sizesHTML.join("")

        html += `
            </div>
        `

        return html
    }
