const imageSources = {
    burger: "burger.jpeg",
    hotdog: "hotdog.jpeg",
    sandwich: "sandwich.jpeg",
    pizza: "pizza.jpeg",
    pancakes: "pancakes.jpeg",
    pasta: "pasta.jpeg",
    sushi: "sushi.jpeg",
    salad: "salad.jpeg",
    fries: "fries.jpeg",
    donut: "donut.jpeg",
    bagel: "bagel.jpeg",
    taco: "taco.jpeg",
    burrito: "burrito.jpeg",
    steak: "steak.jpeg",
    icecream: "icecream.jpeg",
    cake: "cake.jpeg",
    pie: "pie.jpeg",
    soup: "soup.jpeg",
    wings: "wings.jpeg",
    coffee: "coffee.jpeg"
};

let noWarningShown = true;

function lookUpFood() {
    const textInput = document.getElementById("textInput").value.trim().toLowerCase();

    const foodImage = document.getElementById("foodImage");
    const container = document.getElementById("container");

    const existingWarning = document.getElementById("warning");

    if (imageSources[textInput]) {
        foodImage.src = imageSources[textInput];
        foodImage.style.display = "block";
        if (existingWarning) {
            existingWarning.remove();
            noWarningShown = true;
        }

    } else {
        if (noWarningShown){
            foodImage.style.display = "none";
            foodImage.src = "";
            const warnText = document.createElement("p");
            warnText.id = "warning";
            warnText.style.color = "red";
            warnText.innerText = "Image not found. Please enter a valid food item.";
            noWarningShown = false;
            container.appendChild(warnText);
        }
    }
}

const textInputElement = document.getElementById("textInput");

textInputElement.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // stops new line
        lookUpFood();
    }
});
