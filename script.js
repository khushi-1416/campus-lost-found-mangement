const STORAGE_KEY = "campusLostFoundItems";
const form = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterStatus = document.getElementById("filterStatus");
const today = new Date().toISOString().slice(0, 10);
document.getElementById("itemDate").value = today;

let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function resetForm() {
  form.reset();
  document.getElementById("editId").value = "";
  document.getElementById("itemDate").value = today;
  document.getElementById("formTitle").textContent = "Report an item";
  document.getElementById("submitBtn").textContent = "Add item";
  document.getElementById("cancelEdit").classList.add("hidden");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const editId = document.getElementById("editId").value;
  const record = {
    id: editId || String(Date.now()),
    type: document.getElementById("itemType").value,
    name: document.getElementById("itemName").value.trim(),
    category: document.getElementById("category").value,
    location: document.getElementById("location").value.trim(),
    date: document.getElementById("itemDate").value,
    description: document.getElementById("description").value.trim(),
    contact: document.getElementById("contact").value.trim(),
    status: editId ? (items.find(item => item.id === editId)?.status || "Active") : "Active"
  };

  if (!record.name || !record.location || !record.date || !record.category) return;

  if (editId) {
    items = items.map(item => item.id === editId ? record : item);
  } else {
    items.unshift(record);
  }
  saveItems();
  resetForm();
  renderItems();
});

function editItem(id) {
  const item = items.find(record => record.id === id);
  if (!item) return;
  document.getElementById("editId").value = item.id;
  document.getElementById("itemType").value = item.type;
  document.getElementById("itemName").value = item.name;
  document.getElementById("category").value = item.category;
  document.getElementById("location").value = item.location;
  document.getElementById("itemDate").value = item.date;
  document.getElementById("description").value = item.description;
  document.getElementById("contact").value = item.contact;
  document.getElementById("formTitle").textContent = "Edit item";
  document.getElementById("submitBtn").textContent = "Save changes";
  document.getElementById("cancelEdit").classList.remove("hidden");
  document.querySelector(".form-panel").scrollIntoView({ behavior: "smooth" });
}

function updateStatus(id) {
  items = items.map(item => item.id === id ? { ...item, status: item.status === "Claimed" ? "Active" : "Claimed" } : item);
  saveItems();
  renderItems();
}

function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this item record?")) return;
  items = items.filter(item => item.id !== id);
  saveItems();
  renderItems();
  if (document.getElementById("editId").value === id) resetForm();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function renderItems() {
  const query = searchInput.value.trim().toLowerCase();
  const type = filterType.value;
  const status = filterStatus.value;

  const filtered = items.filter(item => {
    const matchesQuery = `${item.name} ${item.location} ${item.category} ${item.description}`.toLowerCase().includes(query);
    const matchesType = type === "All" || item.type === type;
    const matchesStatus = status === "All" || (status === "Claimed" ? item.status === "Claimed" : item.status !== "Claimed");
    return matchesQuery && matchesType && matchesStatus;
  });

  document.getElementById("lostCount").textContent = items.filter(item => item.type === "Lost" && item.status !== "Claimed").length;
  document.getElementById("foundCount").textContent = items.filter(item => item.type === "Found" && item.status !== "Claimed").length;
  document.getElementById("claimedCount").textContent = items.filter(item => item.status === "Claimed").length;
  document.getElementById("recordCount").textContent = `${filtered.length} record${filtered.length === 1 ? "" : "s"}`;

  itemsList.innerHTML = filtered.map(item => `
    <article class="item-card">
      <div class="item-main">
        <div class="item-top">
          <h3>${escapeHTML(item.name)}</h3>
          <span class="tag ${item.type === "Lost" ? "tag-lost" : "tag-found"}">${item.type}</span>
          ${item.status === "Claimed" ? '<span class="tag tag-claimed">Claimed</span>' : ""}
        </div>
        <p class="item-meta">${escapeHTML(item.category)} &nbsp;•&nbsp; ${escapeHTML(item.location)} &nbsp;•&nbsp; ${escapeHTML(item.date)}</p>
        ${item.description ? `<p class="item-description">${escapeHTML(item.description)}</p>` : ""}
        ${item.contact ? `<p class="item-contact">Contact: ${escapeHTML(item.contact)}</p>` : ""}
      </div>
      <div class="item-actions">
        <button class="small-btn" data-action="edit" data-id="${item.id}">Edit</button>
        <button class="small-btn claim" data-action="status" data-id="${item.id}">${item.status === "Claimed" ? "Reopen" : "Claimed"}</button>
        <button class="small-btn delete" data-action="delete" data-id="${item.id}">Delete</button>
      </div>
    </article>`).join("");

  emptyState.classList.toggle("hidden", filtered.length > 0);
}

itemsList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === "edit") editItem(id);
  if (button.dataset.action === "status") updateStatus(id);
  if (button.dataset.action === "delete") deleteItem(id);
});

[searchInput, filterType, filterStatus].forEach(control => control.addEventListener("input", renderItems));
document.getElementById("cancelEdit").addEventListener("click", resetForm);
renderItems();
