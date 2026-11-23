let discountExitBtn = document.querySelector(".discount-exit-btn")
let laterBtn = document.querySelector(".later-btn")
let discountDialog = document.querySelector("#discount-dialog")

function showDiscountDialog()
{discountDialog.setAttribute("open","true")}

function exitDiscountDialog()
{discountDialog.removeAttribute("open")}

discountExitBtn.addEventListener("click", ()=>{exitDiscountDialog()})
laterBtn.addEventListener("click", exitDiscountDialog)




//OLDAL BETÖLT ---> 2mp ELTELIK---> DIALOG MEGJELENIK
setTimeout(() => {
    showDiscountDialog()
}, 2000);