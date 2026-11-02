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
  if 
  (
    hamburgerMenu.classList.contains('is-open') &&
    !hamburgerMenu.contains(event.target) &&
    !hamburgerButton.contains(event.target)
  ) 
  {
    setMenuOpen(false);
  }
});

// VILÁGOS / SÖTÉT MÓD GOMB //
//---------------------------//

const root = document.getElementsByTagName("html")[0]
const themeButton = document.getElementById("themeButton")
const themeButtonImg = document.getElementById("themeButton").getElementsByTagName("img")[0]
const logo = document.getElementById("nav-logo").getElementsByTagName("img")[0]

//BEÁLLÍTÁS AZ OLDAL BETÖLTÉSEKOR 

//csak akkor állítsa be, ha van értéke (ha még nem létezne akkor null értéket adna hozzá)
let savedTheme = localStorage.getItem("theme")
if(savedTheme){root.dataset.theme = localStorage.getItem("theme")}

//GOMB BEÁLLÍTÁSA BETÖLTÉSKOR
localStorage.getItem("theme") ? themeButtonImg.src = "./pics/darkmode-icon.svg": themeButtonImg.src = "./pics/lightmode-icon.svg" ;

//LOGO BEÁLLÍTÁSA BETÖLTÉSKOR
if(savedTheme === "light"){logo.src = "./pics/logo-lightmode.svg"}
else{logo.src = "./pics/logo.svg"}

//TÉMA ÉS GOMB ÁLLÍTÁSA GOMBNYOMÁSKOR
themeButton.onclick = () =>{

  //TÉMA VÁLTÁSA
  if(!root.dataset.theme){

    root.dataset.theme = "light"
    localStorage.setItem("theme","light")

  }
  else{
    root.dataset.theme = ""
    localStorage.setItem("theme","") // "" = dark

  }

  //GOMB KÉPÉNEK VÁLTÁSA
  if(root.dataset.theme == "light"){themeButtonImg.src = "./pics/darkmode-icon.svg"}
  else{themeButtonImg.src = "./pics/lightmode-icon.svg"}
  
  //LOGO VÁLTÁSA
  if(root.dataset.theme == "light"){logo.src = "./pics/logo-lightmode.svg"}
  else{logo.src = "./pics/logo.svg"}
  
}