const form = document.querySelector('form');
const boat = document.getElementById('boat');
const requestedBoat = new URLSearchParams(location.search).get('boat');

if (requestedBoat) {
  boat.value = requestedBoat;
  if (boat.selectedIndex === -1) {
    boat.selectedIndex = 0;
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  location.href = 'thank-you.html';
});
