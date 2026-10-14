const hamburgerButton = document.getElementById('hamburgerButton');
const hamburgerMenu = document.getElementById('hamburger-menu');
const hamburgerMenuLinks = hamburgerMenu.getElementsByTagName("a");

// A menü nyitott vagy zárt állapotának beállítása
function setMenuOpen(isOpen) {
  hamburgerMenu.classList.toggle('is-open', isOpen);
  hamburgerButton.classList.toggle('active', isOpen);
}

/*A hamburger gomb kattintásakor megnézzük, nyitva van-e a menü, majd az ellenkező állapotot állítjuk be. Ez nyitja és zárja is a menüt.*/
hamburgerButton.addEventListener('click', () => {
  setMenuOpen(!hamburgerMenu.classList.contains('is-open'));
});

for (const element of hamburgerMenuLinks) {
  element.addEventListener('click', () => setMenuOpen(false));
}

// A menü bezárása, ha a felhasználó a menün kívülre kattint
document.addEventListener('click', (event) => {
  if (
    hamburgerMenu.classList.contains('is-open') &&
    !hamburgerMenu.contains(event.target) &&
    !hamburgerButton.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});