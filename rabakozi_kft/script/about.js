const apiKey = "AIzaSyB8nG-a6BUndtwb5a4y-1-8qXUZH4Uyv4U";

function searchPlaceId(text, callback){
    const xhrObj = new XMLHttpRequest();

    xhrObj.open("POST", "https://places.googleapis.com/v1/places:searchText", true);
    xhrObj.setRequestHeader("Content-Type", "application/json");
    xhrObj.setRequestHeader("X-Goog-Api-Key", apiKey);
    xhrObj.setRequestHeader(
        "X-Goog-FieldMask",
        "places.id,places.displayName,places.formattedAddress"
    );

    xhrObj.onreadystatechange = () =>{
        if(xhrObj.readyState === 4){
            if(xhrObj.status === 200){callback(null, JSON.parse(xhrObj.responseText))}
            else{callback(new Error("Hiba"))}
        }
    }

    xhrObj.send(JSON.stringify({textQuery: text})) // objektumot vár vissza a google api, pontosan ezzel a kulccsal
}

function getData(placeId, callback){
    const xhrObj = new XMLHttpRequest();
    xhrObj.open("GET", "https://places.googleapis.com/v1/places/" + placeId, true);
    xhrObj.setRequestHeader("X-Goog-Api-Key", apiKey);
    xhrObj.setRequestHeader(
        "X-Goog-FieldMask",
        "displayName,rating,userRatingCount,reviews"
    );
    xhrObj.setRequestHeader("Accept-Language", "hu");

    xhrObj.onreadystatechange = () =>{
        if(xhrObj.readyState === 4){
            if(xhrObj.status === 200){callback(null, JSON.parse(xhrObj.responseText))}
            else{callback(new Error("Hiba"))}
        }
    }

    xhrObj.send()

}

const ratingElement = document.getElementById("about-google-rating");
const ratingCountElement = document.getElementById("about-google-rating-count");
const feedbackWrapper = document.getElementById("feedback-wrapper")

const feedbackRating = document.querySelector(".feedback-info-title")


//HASZNÁLAT
searchPlaceId("Rábaközi Kft.", function(err, places){
    if(err) return console.error(err)
    console.log(places) // ellenőrizni kell hányadik index. jelenleg 0.

    getData(places.places[0].id, function(err, place){
        if(err) return console.err(err)
        console.log(place)
        //ÉRTÉKELÉS FELTÖLTÉSE
        ratingElement.innerText = `${place?.rating} / 5`
        ratingCountElement.innerText = `${place?.userRatingCount}`

        feedbackRating.innerHTML = 
        `
        ${place?.rating} / 5 <span class="feedback-info-rating-count"><span class="feedback-dot-divider">&middot</span> ${place?.userRatingCount} Google értékelés</span>
        `

        //VÉLEMÉNYEK FELTÖLTÉSE --- FIXEN 5db VAN
        let index = 0
        for (const review of place?.reviews) {
            if(index === 4){break;}
            let name = review?.authorAttribution?.displayName
            let rating = ""
            //annyiszor fűzzük hozzá a képet ahány értékelést adtak
            for (let index = 0; index < review?.rating; index++) {
                rating += `<img src="./pics/ertekeles-csillag.svg" alt="Értékelés_csillag">`
            }
            feedbackWrapper.innerHTML += 
            `
            <article class="feedback-item">
                <img src="./pics/feedback-profil.svg" alt="Profilkep ikon" class="feedback-item-prfile">
                <h3>${name} <p class="feedback-item-rating">${rating}</p></h3>
                <span class="feedback-item-divider"></span>
                <p class="feedback-item-desc">,, ${review?.originalText?.text} "</p>
                <span class="feedback-item-divider"></span>
                <p class="feedback-item-time"><img class="feedback-item-time-icon" src="./pics/feedback-time.svg" alt="Ora ikon"> ${review?.relativePublishTimeDescription}</p>
            </article>
            `
            index++
        }
        

    })    

})

