
function sendDemo(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.classList.remove('d-none');
  setTimeout(()=> status.classList.add('d-none'), 2500);
  return false;
}

document.getElementById('year').textContent = new Date().getFullYear();
