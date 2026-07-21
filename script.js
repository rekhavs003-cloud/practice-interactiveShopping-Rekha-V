// Cache DOM elements
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addbutton");
const shoppingList = document.querySelector("#shoppingList");

// Add item
addbutton.addEventListener("click", function () {

    const itemText = itemInput.value.trim();

    if (itemText === "") {
        alert("Please enter an item.");
        return;
    }

    // Create list item
    const li = document.createElement("li");

    // Create text span
    const span = document.createElement("span");
    span.textContent = itemText;

    // Create Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";

    // Create Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "removeBtn";

    // Append elements
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(removeBtn);

    shoppingList.appendChild(li);

    // Clear input
    itemInput.value = "";

    // Remove item
    removeBtn.addEventListener("click", function () {
        shoppingList.removeChild(li);
    });

    // Edit item
    editBtn.addEventListener("click", function () {

        if (editBtn.textContent === "Edit") {

            const input = document.createElement("input");
            input.type = "text";
            input.value = span.textContent;

            li.replaceChild(input, span);

            editBtn.textContent = "Save";

        } else {

            const input = li.querySelector("input");

            span.textContent = input.value;

            li.replaceChild(span, input);

            editBtn.textContent = "Edit";
        }

    });

});