/*BETÖLTÉSKOR CSAK AZ MAIN MENU LEGYEN LÁTHATÓ*/ 
let sections = document.querySelectorAll("section:not(#main_menu-section)")
for (const section of sections) {
    section.style.display = "none"
}



/*ÉLŐ SZERKESZTÉS A POP UP MEGJELENÍTÉSHEZ */ 

let popupInputs = document.querySelectorAll("#modifier-form input")

for (const input of popupInputs) {
    let dialogText = document.querySelector(`#discount-dialog .${input.id}`)
    
    input.addEventListener("input", ()=>{
        dialogText.textContent = input.value
    })
}

/*ACTIVE LINK + section kezelés */

let navLinks = document.querySelectorAll("nav ul li")
/*mindegyik gombhoz beregisztrálunk egy eventlistenert*/ 
for (const link of navLinks) {
    
    /*Gombnyomáskor ismét végig megyünk az összes gombon és mindegyikről levesszük a classt, majd csak ahhoz az egyhez adjuk hozzá ami meg van nyomva*/ 
    link.addEventListener("click", ()=>{
        for (const unactiveLink of navLinks) {
            unactiveLink.classList.remove("activeLink")
            //linkhez tartozó section(HTML-ben az ID-ből egyértelmű a szelektálása)
            let linkSection = document.querySelector(`#${unactiveLink.id.split("-")[0]}-section`)
            //kikapcsoljuk mindegyik megjelenését
            linkSection.style.display = "none"
        }
        // a megnyomott stílusának beállítása és a hozzátartozó section megjelenítése
        link.classList.add("activeLink")
        document.querySelector(`#${link.id.split("-")[0]}-section`).style.display = "block"
    })
}