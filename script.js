// Load saved items when page opens
window.onload = function () {
    loadLostItems();
    loadFoundItems();
};


// --- Lost Items ---

const postButton = document.getElementById("postButton");
const formContainer = document.getElementById("formContainer");

postButton.addEventListener("click", () => {
    formContainer.style.display =
        formContainer.style.display === "block" ? "none" : "block";
});

const lostItemForm = document.getElementById("lostItemForm");
const itemsContainer = document.getElementById("itemsContainer");

lostItemForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("itemName").value;
    const description = document.getElementById("itemDescription").value;
    const location = document.getElementById("itemLocation").value;
    const imageFile = document.getElementById("itemImage").files[0];

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const imageData = e.target.result;
            const item = { name, description, location, image: imageData };
            saveLostItem(item);
            displayLostItem(item);
        };
        reader.readAsDataURL(imageFile);
    } else {
        const item = { name, description, location, image: null };
        saveLostItem(item);
        displayLostItem(item);
    }

    lostItemForm.reset();
});

function displayLostItem(item) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "itemCard";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        itemDiv.remove();
        deleteLostItem(item);
    };

    itemDiv.innerHTML = `
        ${item.image ? `<img src="${item.image}">` : ""}
        <strong>${item.name}</strong><br>
        ${item.description}<br>
        <em>${item.location}</em><br>
    `;

    itemDiv.appendChild(deleteButton);
    itemsContainer.appendChild(itemDiv);
}

function saveLostItem(item) {
    const items = JSON.parse(localStorage.getItem("lostItems")) || [];
    items.push(item);
    localStorage.setItem("lostItems", JSON.stringify(items));
}

function loadLostItems() {
    const items = JSON.parse(localStorage.getItem("lostItems")) || [];
    items.forEach(displayLostItem);
}

function deleteLostItem(itemToDelete) {
    let items = JSON.parse(localStorage.getItem("lostItems")) || [];
    items = items.filter(item =>
        item.name !== itemToDelete.name ||
        item.description !== itemToDelete.description ||
        item.location !== itemToDelete.location
    );
    localStorage.setItem("lostItems", JSON.stringify(items));
}



// --- Found Items ---

const postFoundButton = document.getElementById("postFoundButton");
const foundFormContainer = document.getElementById("foundFormContainer");

postFoundButton.addEventListener("click", () => {
    foundFormContainer.style.display =
        foundFormContainer.style.display === "block" ? "none" : "block";
});

const foundItemForm = document.getElementById("foundItemForm");
const foundItemsContainer = document.getElementById("foundItemsContainer");

foundItemForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("foundName").value;
    const description = document.getElementById("foundDescription").value;
    const location = document.getElementById("foundLocation").value;
    const imageFile = document.getElementById("foundImage").files[0];

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const imageData = e.target.result;
            const item = { name, description, location, image: imageData };
            saveFoundItem(item);
            displayFoundItem(item);
        };
        reader.readAsDataURL(imageFile);
    } else {
        const item = { name, description, location, image: null };
        saveFoundItem(item);
        displayFoundItem(item);
    }

    foundItemForm.reset();
});

function displayFoundItem(item) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "itemCard";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function () {
        itemDiv.remove();
        deleteFoundItem(item);
    };

    itemDiv.innerHTML = `
        ${item.image ? `<img src="${item.image}">` : ""}
        <strong>${item.name}</strong><br>
        ${item.description}<br>
        <em>${item.location}</em><br>
    `;

    itemDiv.appendChild(deleteButton);
    foundItemsContainer.appendChild(itemDiv);
}

function saveFoundItem(item) {
    const items = JSON.parse(localStorage.getItem("foundItems")) || [];
    items.push(item);
    localStorage.setItem("foundItems", JSON.stringify(items));
}

function loadFoundItems() {
    const items = JSON.parse(localStorage.getItem("foundItems")) || [];
    items.forEach(displayFoundItem);
}

function deleteFoundItem(itemToDelete) {
    let items = JSON.parse(localStorage.getItem("foundItems")) || [];
    items = items.filter(item =>
        item.name !== itemToDelete.name ||
        item.description !== itemToDelete.description ||
        item.location !== itemToDelete.location
    );
    localStorage.setItem("foundItems", JSON.stringify(items));
}
