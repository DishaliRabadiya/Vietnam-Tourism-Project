// Interactive Filtering for Destinations
function filterCategory(category, button) {
  // Update active state on buttons
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');

  // Filter card elements
  const cards = document.querySelectorAll('#destinations-grid .card');
  cards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// Modal Handling
let selectedTourName = '';

function openBookingModal(tourName) {
  selectedTourName = tourName;
  document.getElementById('modal-title').innerText = `Book ${tourName}`;
  document.getElementById('booking-modal').classList.add('active');
}

function closeBookingModal() {
  document.getElementById('booking-modal').classList.remove('active');
}

function submitBooking(event) {
  event.preventDefault();
  const name = document.getElementById('user-name').value;
  const email = document.getElementById('user-email').value;

  alert(`🎉 Thank you ${name}! Your booking request for "${selectedTourName}" has been received. We sent confirmation details to ${email}.`);
  closeBookingModal();
  document.getElementById('booking-form').reset();
}

function handleSearch() {
  const destinationSelect = document.getElementById('search-destination').value;
  alert(`Searching tours for selection: ${destinationSelect.toUpperCase()}...`);
}
