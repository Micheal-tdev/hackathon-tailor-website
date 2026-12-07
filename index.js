function sendwhatsapp() {
  const phonenumber = '2348101596149';

  const name = document.querySelector('.name').value.trim();
  const number = document.querySelector('.number').value.trim();
  const type = document.querySelector('.type').value;
  const date = document.querySelector('.date').value || 'Not sure yet';
  const message = document.querySelector('.message').value.trim();

  const text =
    '*Name:* ' + name + '\n\n' +
    '*Number:* ' + number + '\n\n' +
    '*Type:* ' + type + '\n\n' +
    '*Date:* ' + date + '\n\n' +
    '*Message:* ' + message;

  const url = 'https://wa.me/' + phonenumber + '?text=' + encodeURIComponent(text);

  window.open(url, '_blank');
}

document.querySelector('.form').addEventListener('submit', function (e) {
  e.preventDefault();
  sendwhatsapp();
});

// Close the mobile menu when a link inside it is tapped
const navToggle = document.querySelector('#nav-toggle');
const navLinks = document.querySelectorAll('.site-nav a');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    navToggle.checked = false;
  });
});