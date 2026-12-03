function sendwhatsapp() {
  let phonenumber = '+2349121242936'

  let name = document.querySelector('.name').value;
  let number = document.querySelector('.number').value;
  let type = document.querySelector('.type').value;
  let date = document.querySelector('.date').value;
  let message = document.querySelector('.message').value;

  let url = 'https://wa.me/' + phonenumber + '?text=' 
  +'*Name :* ' +name+'%0a%0a'
  +'*Number :* ' +number+'%0a%0a'
  +'*Type :* ' +type+'%0a%0a'
  +'*Date :* ' +date+'%0a%0a'
  +'*Message :* ' +message+'%0a%0a'

  window.open(url, '_blank').focus();
}

document.querySelector('.form').addEventListener('submit', function (e) {
  e.preventDefault();
  sendwhatsapp();
});

