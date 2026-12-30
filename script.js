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
