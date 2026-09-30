const hamburgerButton = document.getElementById('hamburgerButton');
const hamburgerMenu = document.getElementById("hamburger-menu")

let isOpen = false
hamburgerButton.addEventListener('click', () => {
  hamburgerButton.classList.toggle('active');
  
  if(!isOpen){hamburgerMenu.style.display = "flex"; isOpen = true}

  else{hamburgerMenu.style.display = "none"; isOpen = false;}
});


