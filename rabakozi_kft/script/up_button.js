let upButton = document.getElementById("up_button")

upButton.addEventListener("click",()=>{
    
    window.scrollTo({
        top:0,
        behavior:"smooth"
    })
})

window.onscroll=()=>{
    if (document.body.scrollTop>500 || document.documentElement.scrollTop > 500) {
        
        upButton.style.display="block"
    }
    else{
        upButton.style.display="none"
    }
}

