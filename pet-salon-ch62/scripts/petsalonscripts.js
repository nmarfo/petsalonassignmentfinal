let pets = [
  {
    name: "Bella",
    age: 3,
    gender: "Female",
    service: "Grooming",
    breed: "Golden Retriever"
  },
  {
    name: "Max",
    age: 5,
    gender: "Male",
    service: "Vaccination",
    breed: "Labrador"
  },
  {
    name: "Luna",
    age: 2,
    gender: "Female",
    service: "Check-up",
    breed: "Beagle"
  }
];

// Function to display total number of registered pets
function displayPetCount() {
  let countElement = document.getElementById("petCount");
  countElement.textContent = pets.length;
}

// Function to display pet names
function displayPetNames() {
  let listElement = document.getElementById("petNames");
  listElement.innerHTML = ""; // Clear previous entries

  // Iterate through pets array
  for (let i = 0; i < pets.length; i++) {
    let pet = pets[i];
    let listItem = document.createElement("li");
    listItem.textContent = pet.name + " - " + pet.breed;
    listElement.appendChild(listItem);
  }
}

// Call functions when page loads
window.onload = function () {
  displayPetCount();
  displayPetNames();
};