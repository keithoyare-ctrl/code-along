import Place from "./place.js";
import PlaceTracker from "./placeTracker.js";

const tracker = new PlaceTracker();

document.getElementById("place-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const location = document.getElementById("location").value;
  const landmarks = document.getElementById("landmarks").value.split(",");
  const timeOfYear = document.getElementById("timeOfYear").value;
  const notes = document.getElementById("notes").value;

  const place = new Place(location, landmarks, timeOfYear, notes);
  tracker.addPlace(place);

  displayPlaces();
});

function displayPlaces() {
  const list = document.getElementById("places-list");
  list.innerHTML = "";

  tracker.places.forEach(place => {
    const li = document.createElement("li");
    li.textContent = place.location;

    li.addEventListener("click", () => {
      displayDetails(place);
    });

    list.appendChild(li);
  });
}

function displayDetails(place) {
  const details = document.getElementById("place-details");
  details.innerHTML = `
    <h2>${place.location}</h2>
    <p><strong>Landmarks:</strong> ${place.landmarks.join(", ")}</p>
    <p><strong>Time of Year:</strong> ${place.timeOfYear}</p>
    <p><strong>Notes:</strong> ${place.notes}</p>
  `;
}
