const apiKey = "AIzaSyB8nG-a6BUndtwb5a4y-1-8qXUZH4Uyv4U";



const placeId = "ChIJzS48Mx74aUcRL76Xu9tqTaU"; // egyszer kell lekérni, lásd lent
/*HA VÁLTOZNA AZ ID ezzel lehet lekérni konzolból is:
const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress"
    },
    body: JSON.stringify({ textQuery: "Rábaközi Kft." })
});
console.log(await res.json());
*/ 
const maxReviews = 4;



const ratingElement = document.getElementById("about-google-rating");
const ratingCountElement = document.getElementById("about-google-rating-count");
const feedbackWrapper = document.getElementById("feedback-wrapper");
const feedbackRating = document.querySelector(".feedback-info-title");

// Az értékelők szövege nem megbízható, ezért innerHTML előtt escape-eljük
/*REGEX-szel működik ---> lényeg, hogy a támadók szövege lehetne html is, amiben olyan scripteket/
kódokat küldhetnének, amik a felhasználóknál lefutnának.
Ezért ezeket a karaktereket lecseréljük a megfelelő HTML entitásokra, így a böngésző nem fogja futtatni a kódot, hanem sima szövegként jeleníti meg.
*/ 
function escapeHtml(str = "") {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

async function loadGoogleReviews() {
    try 
    {
        const response = await fetch("https://places.googleapis.com/v1/places/" + placeId, {
            headers: {
                "X-Goog-Api-Key": apiKey,
                "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews",
                "Accept-Language": "hu"
            }
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => null); // nullt ad vissza, ha a bejött json(hibát tartalmazza) nem parseolható
            throw new Error(`Hiba: ${response.status} ${errBody?.error?.message ?? ""}`);
        }
        const place = await response.json();
        console.log(place);

        //ÉRTÉKELÉS FELTÖLTÉSE
        ratingElement.innerText = `${place?.rating} / 5`;
        ratingCountElement.innerText = `${place?.userRatingCount}`;

        feedbackRating.innerHTML = `
            ${place?.rating} / 5 <span class="feedback-info-rating-count"><span class="feedback-dot-divider">&middot;</span> ${place?.userRatingCount} Google értékelés</span>
        `;

        //VÉLEMÉNYEK FELTÖLTÉSE
        const reviews = (place?.reviews ?? []).slice(0, maxReviews);
        let reviewHtml = "";

        for (const review of reviews) {
            const name = escapeHtml(review?.authorAttribution?.displayName);
            const text = escapeHtml(review?.originalText?.text ?? review?.text?.text);
            const time = escapeHtml(review?.relativePublishTimeDescription);

            //annyiszor fűzzük hozzá a képet ahány csillagot adtak
            const rating = `<img src="./pics/ertekeles-csillag.svg" alt="Értékelés_csillag">`.repeat(review?.rating ?? 0);

            reviewHtml += `
            <article class="feedback-item">
                <img src="./pics/feedback-profil.svg" alt="Profilkep ikon" class="feedback-item-prfile">
                <h3>${name} <p class="feedback-item-rating">${rating}</p></h3>
                <span class="feedback-item-divider"></span>
                <p class="feedback-item-desc">,, ${text} "</p>
                <span class="feedback-item-divider"></span>
                <p class="feedback-item-time"><img class="feedback-item-time-icon" src="./pics/feedback-time.svg" alt="Ora ikon"> ${time}</p>
            </article>
            `;
        }

        feedbackWrapper.innerHTML += reviewHtml;
    } 
    catch (err) {
        console.error(err);
        
        feedbackWrapper.innerHTML = 
        `
        <div class="feedback-error">
            <img src="../pics/error-icon.svg" alt="Error ikon">
            <p>Hiba történt az adatok lekérése közben.</p>
            <p>Kérlek próbáld újra később!</p>
        </div>
        `;
        
        document.querySelector("#about-google-rating").innerText = "N/A";
    }
}

loadGoogleReviews();