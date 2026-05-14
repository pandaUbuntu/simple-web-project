const button = document.getElementById("button-id");
const header = document.getElementById("header-id");

function changeHeader(color, text) {
    header.style.color = color;
    header.innerText = text;
}


button.addEventListener("click", () => {
    setTimeout(() => {
        changeHeader("rgba(135, 0, 203, 0.38)", "Заголовок змінено!");
    }, 3000);
    
});

button.onclick = () => {
    setTimeout(() => {
        changeHeader("blue", "Заголовок змінено ще раз!");
    }, 200);
    
}

const sw = document.querySelector("#switch");
const body = document.querySelector("body");

sw.oninput = () => {
	if (sw.checked == true) {
		body.classList.add("dark");
	} else {
		body.classList.remove("dark");
	}
};

const boxButton = document.getElementById("button-box-id");
const boxContainer = document.querySelector(".box-container");

boxButton.onclick = () => {
    if (boxContainer.classList.contains("custom-box")) {
        boxContainer.classList.remove("custom-box");
    } else {
        boxContainer.classList.add("custom-box");
    }
}

const cartButton = document.getElementById("button-cart-id");
const cardContainer = document.querySelector(".card-container");

cartButton.onclick = () => {
    cardContainer.classList.toggle("hidden");
}


const listButton = document.getElementById("button-list-id");
const listContainer = document.querySelector(".list");
let listItemCount = 4;

listButton.onclick = () => {

    const newLi = document.createElement("li");

    newLi.setAttribute("id", "list-item-" + listItemCount);

    newLi.textContent = "Пункт " + listItemCount;
    newLi.classList.add("red-li");

    listContainer.appendChild(newLi);
    listItemCount++;
}
