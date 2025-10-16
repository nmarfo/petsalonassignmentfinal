const petForm = document.getElementById("petForm");
const petsTableBody = document.querySelector("#petsTable tbody");

let pets = []; // store registered pets

petForm.addEventListener("submit", registerPet);

function registerPet(event) {
  event.preventDefault();

  // Get form values
  const name = petForm.elements["name"].value.trim();
  const age = petForm.elements["age"].value.trim();
  const breed = petForm.elements["breed"].value;
  const gender = petForm.elements["gender"].value;
  const color = petForm.elements["color"].value.trim();
  const service = petForm.elements["service"].value;

  // Create pet object
  const pet = { id: Date.now(), name, age, breed, gender, color, service };

  // Add to array
  pets.push(pet);

  // Display pet in table
  displayRow(pet);

  // Reset form
  petForm.reset();
}

function displayRow(pet) {
  const row = document.createElement("tr");
  row.setAttribute("data-id", pet.id);

  row.innerHTML = `
    <td>${pet.name}</td>
    <td>${pet.age}</td>
    <td>${pet.gender}</td>
    <td>${pet.breed}</td>
    <td>${pet.color}</td>
    <td>${pet.service}</td>
    <td>
      <button class="btn btn-danger btn-sm" onclick="deleteRow(${pet.id})">Delete</button>
    </td>
  `;

  petsTableBody.appendChild(row);
}

function deleteRow(id) {
  // Remove from array
  pets = pets.filter(pet => pet.id !== id);

  // Remove from DOM
  const row = document.querySelector(`tr[data-id="${id}"]`);
  if (row) row.remove();
}
