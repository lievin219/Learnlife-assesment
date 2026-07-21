const rentalForm = document.getElementById('rental-form')
const startDateInput =document.getElementById('start-date')
const endDateInput = document.getElementById('end-date');
const locationInput = document.getElementById('location');
const formMessage = document.getElementById('form-message');
const resultsSection = document.getElementById('results-section');
const resultsList = document.getElementById('results-list');
const confirmationSection = document.getElementById('confirmation-section');
const confirmationDetails = document.getElementById('confirmation-details');

const bikes = [
  {
    id: 1,
    name: "Sam's Mountain Bike",
    rate: 400,
    location: 'Kacyiru',
    type: 'Mountain',
  },
  {
    id: 2,
    name: "Alex's Road Bike",
    rate: 500,
    location: 'Nyamirambo',
    type: 'Road',
  },
];

const today = new Date().toISOString().split('T')[0];
startDateInput.value = today;
endDateInput.value= today;

function formatDate(dateValue) {
  const date = new Date(dateValue);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function calculateRentalDays(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffInDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffInDays + 1);
}

function renderResults(location, days) {
  const normalizedLocation = location.trim().toLowerCase();
  const matchingBikes = bikes.filter((bike) => {
    const bikeLocation = bike.location.toLowerCase();
    return bikeLocation.includes(normalizedLocation) || normalizedLocation.includes(bikeLocation);
  });

  const offers = matchingBikes.length >= 2 ? matchingBikes : bikes;

  resultsList.innerHTML = '';
  offers.forEach((bike) => {
    const card = document.createElement('article');
    card.className = 'bike-card';

    const details = document.createElement('div');
    details.innerHTML = `
      <div class="bike-name">${bike.name}</div>
      <div class="bike-meta">${bike.type} bike • ${bike.location}</div>
      <div class="bike-meta">${bike.rate} RWF/day</div>
      <div class="bike-meta">${days} day rental</div>
    `;

    const button = document.createElement('button');
    button.className = 'rent-btn';
    button.textContent = 'Rent This Bike';
    button.dataset.bikeId = String(bike.id);

    card.append(details, button);
    resultsList.appendChild(card);
  });

  resultsSection.hidden = false;
  confirmationSection.hidden = true;
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

rentalForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const startDate = startDateInput.value;
  const endDate = endDateInput.value;
  const location = locationInput.value.trim();

  if (!startDate || !endDate || !location) {
    formMessage.textContent = 'Please fill out every field to find a bike.';
    return;
  }

  if (new Date(endDate) < new Date(startDate)) {
    formMessage.textContent = 'End date must be on or after the start date.';
    return;
  }

  const days = calculateRentalDays(startDate, endDate);
  formMessage.textContent = '';
  renderResults(location, days);
});

resultsList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-bike-id]');
  if (!button) {
    return null;
  }

  const bikeId = Number(button.dataset.bikeId);
  const selectedBike = bikes.find((bike) => bike.id === bikeId);
  const startDate = startDateInput.value;
  const endDate = endDateInput.value;
  const location = locationInput.value.trim();
  const days = calculateRentalDays(startDate, endDate);
  const totalCost = selectedBike.rate * days;

  confirmationDetails.innerHTML = `Confirmed! Pick up at ${selectedBike.location}. Cost: ${totalCost} RWF for ${days} day${days > 1 ? 's' : ''}.`;
  confirmationSection.hidden = false;
  confirmationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
