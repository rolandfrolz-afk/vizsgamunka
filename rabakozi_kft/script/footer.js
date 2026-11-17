let openToggle=document.getElementById("open-toggle")
let openToggleText=document.getElementById("open-toggle-text")
let ringToggle=document.getElementById("dot")

let openStart=8*60
let openEndWeek=17*60

let openEndSaturday=12*60

let date=new Date() //aktuális dátum
let day=date.getDay()
let minute=date.getMinutes() //aktuális perc
let hour=date.getHours()*60 //aktuális óra *60 -> aktuális óra átváltva percbe
let currentTime=minute+hour //jelenlegi idő percben

function isOpenFunction(time,day){      //mindig megnézi, hogy az idő benne van-e a megfelelő intervallumban
    let available=false
    if (time<openStart || time>openEndWeek) {
        //console.log("zárva")
        //console.log(available)
        return available
    }
    else if(time>openStart && time <openEndWeek){
        //console.log("nyitva")
        available=true
        //console.log(available)
        return available
    }
    else if(time<openStart || time>openEndSaturday){
        //console.log("zárva szombaton")
        //console.log(available)
        return available
    }
    else if(time>openStart && time<openEndSaturday){
        //console.log("nyitva szombaton")
        available=true
        //console.log(available)
        return available
    }
    else if (day==6) {
        //console.log("zárva vasárnap")
        //console.log(available)
        return available
    }
    
}

function update(currentTime,day) {                  //frissíti a nyitva/zárva állapotot
    let available=isOpenFunction(currentTime,day)
    openToggle.classList.toggle("available",available)
    openToggle.classList.toggle("unavalible",!available)
    ringToggle.classList.toggle("dot-available",available)
    ringToggle.classList.toggle("dot-unavailable",!available)
    openToggleText.textContent= available ? "Jelenleg nyitva" : "Jelenleg zárva"
        
}

update(currentTime,day)
setInterval(() => {                 //frissíti az időt minden percben
    minute=date.getMinutes() //aktuális perc
    hour=date.getHours()*60 //aktuális óra *60 -> aktuális óra átváltva percbe
    currentTime=minute+hour //jelenlegi idő percben
    update(currentTime,day)
    
}, 60000);

