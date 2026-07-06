// Grab element references
const itemSelect = document.getElementById("itemSelect");
const itemId = document.getElementById("itemId");
const itemName = document.getElementById("itemName");
const itemCategory = document.getElementById("itemCategory");
const itemInventory = document.getElementById("itemInventory");
const itemPrice = document.getElementById("itemPrice");

// Build the option list from the "items" array
items.forEach((item) => {
  const option = document.createElement("option");
  option.value = item.id;      // store id as the value
  option.textContent = item.name;
  itemSelect.appendChild(option);
});

// Clear all displayed data
function clearDetail() {
  itemId.textContent = "";
  itemName.textContent = "";
  itemCategory.textContent = "";
  itemInventory.textContent = "";
  itemPrice.textContent = "";
}

// React to selection changes
itemSelect.addEventListener("change", () => {
  const selectedId = itemSelect.value;

  // Empty option -> clear everything
  if (selectedId === "") {
    clearDetail();
    return;
  }

  // Find the matching item and show its detail
  const item = items.find((i) => i.id === Number(selectedId));
  if (item) {
    itemId.textContent = item.id;
    itemName.textContent = item.name;
    itemCategory.textContent = item.category;
    itemInventory.textContent = item.inventory;
    itemPrice.textContent = item.price;
  }
});