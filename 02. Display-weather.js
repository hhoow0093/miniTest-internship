import axios from 'axios';

const apiKey = "f8e1dff30a1bc8afb442172fcbe21def"
const city_name = "Jakarta"
const url = `http://api.openweathermap.org/data/2.5/forecast?q=${city_name}&appid=${apiKey}`;


const convertDate = (dt) => {
    let date = new Date(dt * 1000); 

    let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    let readable = date.toLocaleDateString('en-GB', options);

    return readable;
}

try {
    const response = await axios.get(url);
    // console.log(response);
    // console.log(response.data.list);
    let Date = response.data.list[0].dt;
    console.log(`Weather forecast in ${city_name}: `)
    for (let i = 0; i < 5; i++) { 
        response.data.list.map(weather => { 
            if (weather.dt === Date) { 
                // console.log(weather);
                let readableDate = convertDate(weather.dt);
                console.log(readableDate + " : " + (weather.main.temp - 273.15).toFixed(2) + "°C");

            }
        })
        // next day
        Date += 86400;
    }

} catch (error) {
    console.log(error);
}