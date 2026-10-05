const hamburgerButton = document.getElementById('hamburgerButton');
const hamburgerMenu = document.getElementById('hamburger-menu');
const hamburgerMenuLinks = document.getElementById("hamburger-menu").getElementsByTagName("a")


hamburgerButton.addEventListener('click', () => {
  const isOpen = hamburgerMenu.classList.toggle('is-open'); // ha rajta van már leszedi, ha nincs rajta akkor rárakja
  hamburgerButton.classList.toggle('active', isOpen); // ha isOpen true akkor rárakja az active class-t, ha false akkor leveszi
  
});

for (const element of hamburgerMenuLinks) {
  element.onclick = () => {
    const isOpen = hamburgerMenu.classList.toggle('is-open');
    hamburgerButton.classList.toggle('active', isOpen);
  }
}
