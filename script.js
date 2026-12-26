
let generateBtn = document.querySelector("#generateBtn");
let copyBtn = document.querySelector("#copyBtn");
let colorCode = document.querySelector("#colorCode");

// Generate random HEX color
function generateColor() {

    let red = Math.floor(Math.random() * 256);
    let green = Math.floor(Math.random() * 256);
    let blue = Math.floor(Math.random() * 256);

    let hexColor = "#" +
        red.toString(16).padStart(2, '0') +
        green.toString(16).padStart(2, '0') +
        blue.toString(16).padStart(2, '0');

    return hexColor.toUpperCase();
}

// Generate button functionality
generateBtn.addEventListener("click", function() {

    let color = generateColor();

    document.body.style.backgroundColor = color;
    colorCode.textContent = color;

});

// Copy button functionality
copyBtn.addEventListener("click", function() {

    let color = colorCode.textContent;

    navigator.clipboard.writeText(color)
        .then(() => {

            copyBtn.textContent = "Copied!";

            setTimeout(() => {
                copyBtn.textContent = "Copy Color";
            }, 2000);

        })
        .catch((error) => {
            console.log("Clipboard error:", error);
        });

});
