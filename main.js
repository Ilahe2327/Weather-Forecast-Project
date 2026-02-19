const searchInput = document.querySelector(".searchInput")
const cityName = document.querySelector(".cityName")
const degree = document.querySelector(".degree")
const declaration = document.querySelector(".declaration")

searchInput.addEventListener("keypress" , search)


const weather = new Weather()


function search(e){
    // console.log(e.keyCode)
    if(e.keyCode == 13){
        let cityName = searchInput.value.trim()
        weather.getWeather(cityName)
       .then(data =>{
        console.log(data)
        display(data)
       })
       .catch((err => console.log(err)))
    }
}

function display(data){
    cityName.textContent = data.name
    degree.textContent = Math.round(data.main.temp)+"°C"
    declaration.textContent = data.weather[0].description
}