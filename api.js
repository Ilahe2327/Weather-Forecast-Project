class Weather{
    constructor(){
        this.url ="https://api.openweathermap.org/data/2.5/weather"
        this.myKey = "f1cd12a166c656b64d1289a7059cee90"
    }

    // getWeather(cityName){
    //   fetch(`${this.url}?q=${cityName}&appid=${this.myKey}&units=metric&lang=az`)
    // .then((res=>res.json()))
    // .then((data =>console.log(data)))
    // .catch((err=>console.log(err))}

    async getWeather(cityName){
    const data = await((await (fetch(`${this.url}?q=${cityName}&appid=${this.myKey}&units=metric&lang=az`))).json())
    // .then((res=>res.json()))
    // console.log(data)
    return data
}}