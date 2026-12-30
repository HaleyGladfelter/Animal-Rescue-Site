let selectedRoles = [];

function addRole(role) {
  if (!selectedRoles.includes(role)) {
    selectedRoles.push(role);
    updateDisplay();
    saveData();
  }
}

function updateDisplay() {
  const list = document.getElementById('selected');
  list.innerHTML ='';

  selectedRoles.forEach(role => {
    const li = document.createElement('li');
    li. textContent = role;
    list.appendChild(li);
  }
};

document.getElementById('contactForm')
.addEventListener('submit',function(event) {
  let isValid = true;
  const name =
document.getElementById('name').value;
  if (name === "") {
  document. getElementById ('nameError').
  textContent ="Name is required.";
    isValid = false;
  }
  const email =
 document.getElementById('email').value
  if (!email.includes('@')){
 document.getElementById('emailError').textContent = "Please enter a valid email adress.";
    isValid = false;
  }

  if(!itValid) {
    event.preventDefault();
  }
});
