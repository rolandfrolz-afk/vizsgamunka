/*ÉLŐ SZERKESZTÉS A POP UP MEGJELENÍTÉSHEZ */ 

let popupInputs = document.querySelectorAll("#modifier-form input")

for (const input of popupInputs) {
    let dialogText = document.querySelector(`#discount-dialog .${input.id}`)
    
    input.addEventListener("input", ()=>{
        dialogText.textContent = input.value
    })
}