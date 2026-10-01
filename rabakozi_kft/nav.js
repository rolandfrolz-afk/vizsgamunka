const hamburgerButton = document.getElementById('hamburgerButton');
const hamburgerMenu = document.getElementById('hamburger-menu');

hamburgerButton.addEventListener('click', () => {
  const isOpen = hamburgerMenu.classList.toggle('is-open'); // ha rajta van már leszedi, ha nincs rajta akkor rárakja
  hamburgerButton.classList.toggle('active', isOpen); // ha isOpen true akkor rárakja az active class-t, ha false akkor leveszi
  
});


