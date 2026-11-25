const carApiKey = "gjimgczp0_tq5kh1xeu_hdfqlbgju";
const url = new URL("https://api.carsxe.com/v1/ymm-options");
url.search = new URLSearchParams({key: carApiKey});

async function loadCars() {
    
    let response = await fetch(url)
    let cars = await response.json()

    console.log(cars)

}
loadCars()
