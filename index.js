// Disable right click
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, etc
document.addEventListener('keydown', (e) => {
  if (
    e.keyCode === 123 || // F12
    (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) || // Ctrl+Shift+I/J
    (e.ctrlKey && e.keyCode === 85) // Ctrl+U
  ) {
    e.preventDefault();
    e.stopPropagation();
  }
});

// Optionally detect DevTools open (works in some cases)
setInterval(() => {
  const devtools = /./;
  devtools.toString = function () {
    this.opened = true;
    throw new Error('DevTools detected');
  };
  console.log('%c', devtools);
}, 1000);

var navbartoggler = document.getElementById("navbartoggler");
var navbarNav = document.getElementById("navbarNav")
const Day3 = document.getElementById("Day3");
const Day5 = document.getElementById("Day5");
const Day7 = document.getElementById("Day7");
const ClickOn3Days = document.getElementById("ClickOn3Days");
const ClickOn5Days = document.getElementById("ClickOn5Days");
const ClickOn7Days = document.getElementById("ClickOn7Days");
const imgList = Array.from(document.querySelectorAll(".BoxDailyForecastMaps img"));
var body =  document.querySelector("body");
var LightImgBox = document.getElementById("LightImgBox");
const ImgBox = document.getElementById("ImgBox");
const chevronRight = document.getElementById("chevronRight");
const chevronleft = document.getElementById("chevronleft");
const ClostBTN = document.getElementById("ClostBTN");
const imgListGallery = Array.from(document.querySelectorAll(".gallery-card-photo img"));
const galleryBox = document.getElementById("galleryBox");
const galleryBoxLight = document.getElementById("galleryBoxLight");
const ArrowRight = document.getElementById("ArrowRight");
const Arrowleft = document.getElementById("Arrowleft");
const ArrowClose = document.getElementById("ArrowClose");
var index ;


window.addEventListener("scroll" , function(){
    var nav = document.querySelector("nav");


    nav.classList.toggle("sticky" , window.scrollY > 0);
    // "white-scroll"
    document.getElementById("navScroll").classList.toggle("white-scroll" , window.scrollY > 0)
    document.getElementById("navScroll1").classList.toggle("white-scroll", window.scrollY > 0)
    document.getElementById("navScroll2").classList.toggle("white-scroll", window.scrollY > 0)
    document.getElementById("navScroll3").classList.toggle("white-scroll", window.scrollY > 0)

    document.getElementById("navScroll4").classList.toggle("white-scroll", window.scrollY > 0)
    document.getElementById("navScroll5").classList.toggle("white-scroll", window.scrollY > 0)
    document.getElementById("navScroll6").classList.toggle("white-scroll", window.scrollY > 0)
    document.getElementById("Sweather").classList.toggle("white-scroll", window.scrollY > 0)

    navbarNav.classList.replace("p-3" , "p-0")
})






ClickOn3Days.classList.add("active");
ClickOn3Days.addEventListener("click", function(){
    Day3.classList.remove("d-none");
    Day5.classList.add("d-none");
    Day7.classList.add("d-none");
    ClickOn3Days.classList.add("active");
    ClickOn5Days.classList.remove("active");
    ClickOn7Days.classList.remove("active");


});
ClickOn5Days.addEventListener("click", function(){
    Day3.classList.add("d-none");
    Day5.classList.remove("d-none");
    ClickOn3Days.classList.remove("active");
    Day7.classList.add("d-none");
    ClickOn5Days.classList.add("active");
    ClickOn7Days.classList.remove("active");


});
ClickOn7Days.addEventListener("click", function(){
    Day3.classList.add("d-none");
    Day5.classList.add("d-none");
    Day7.classList.remove("d-none");
    ClickOn7Days.classList.add("active");
    ClickOn3Days.classList.remove("active");
    ClickOn5Days.classList.remove("active");


});
for (var i = 0; i < imgList.length; i++) {
imgList[i].addEventListener("click", function(e){
    LightImgBox.classList.remove("d-none");
        var img = e.target;
         index = imgList.indexOf(img);
         var src = img.getAttribute("src");
         ImgBox.style.backgroundImage = `url("${src}")`;
         body.classList.add("overflow-hidden");
         ImgBox.style.backgroundSize = `cover` 
         ImgBox.style.backgroundPosition = `center` 

}
)};
chevronRight.addEventListener("click", function(e){
    index += 1;
    if(index === imgList.length){
        index = 0;
    }
        var img = imgList[index]
        var src = img.getAttribute("src");
        ImgBox.style.backgroundImage = `url("${src}")`; 
});
chevronleft.addEventListener("click", function(e){
    index -= 1;
    if(index < 0){
        index = imgList.length - 1;
    }
    var img = imgList[index]
    var src = img.getAttribute("src");
    ImgBox.style.backgroundImage = `url("${src}")`; 
    
});
ClostBTN.addEventListener("click", function(e){
    LightImgBox.classList.add("d-none");
    body.classList.remove("overflow-hidden");
});
LightImgBox.addEventListener("click", function(e){
    LightImgBox.classList.add("d-none");
    body.classList.remove("overflow-hidden");

});
ImgBox.addEventListener("click", function(e){
    e.stopPropagation();
});


for (var i = 0; i <imgListGallery.length; i++) {
    imgListGallery[i].addEventListener("click", function(e){
        galleryBox.classList.remove("d-none");
        index = imgList.indexOf(img);
        var img = e.target;
        var src = img.getAttribute("src");
        galleryBoxLight.style.backgroundImage = `url("${src}")`; 
        body.classList.add("overflow-hidden");
    }
)};
ArrowRight.addEventListener("click", function(e){
    index += 1;
    if(index === imgListGallery.length){
        index = 0;
    }
    
        var img = imgListGallery[index]
        var src = img.getAttribute("src");
        galleryBoxLight.style.backgroundImage = `url("${src}")`; 
        
});
Arrowleft.addEventListener("click", function(e){
    index -= 1;
    if(index < 0){
        index = imgListGallery.length - 1;
    }
    
    var img = imgListGallery[index]
    var src = img.getAttribute("src");
    galleryBoxLight.style.backgroundImage = `url("${src}")`; 
});

ArrowClose.addEventListener("click", function(e){
    galleryBox.classList.add("d-none");
    body.classList.remove("overflow-hidden");
});

galleryBox.addEventListener("click", function(e){
    body.classList.remove("overflow-hidden");
    galleryBox.classList.add("d-none");
});
galleryBoxLight.addEventListener("click", function(e){
    e.stopPropagation();

});
function logerror(err){
    console.log(err);
}
 async function Fetch(country){
    try {
        const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=86441bba572b4a76812134220241809%20&q=${country}&days=3&aqi=no&alerts=no`);
        if(!res.ok)throw new Error(res.error.message)
        const data = await res.json();
    
        const {
            location: { name: countryName },
            forecast: { forecastday },
          } = data;
          const weather = [];
    for (let i = 0; i < forecastday.length; i++) {
      weather.push({
        temp: {
          min: forecastday[i].day.mintemp_c,
          max: forecastday[i].day.maxtemp_c,
          current: forecastday[i].day.avgtemp_c,
          humidity: forecastday[i].day.avghumidity,
          maxwind: forecastday[i].day.maxwind_kph,
          condition:forecastday[i].day.condition.text,
          icon:forecastday[i].day.condition.icon,
          
        },
        date: forecastday[i].date,
        dayName: new Date(forecastday[i].date).toLocaleDateString("en-US", {
            weekday: "long",
          }),
        });
    }
    const [todayWeather, tomorrowWeather, afterTomorrowWeather ,Day4 , Day5 ,Day6 , Day7] = weather ;
    const card = cards(
      todayWeather,
      afterTomorrowWeather,
      tomorrowWeather,
      Day4,
      Day5,
      Day6,
      Day7,
      countryName,

    );
  }catch(err){
    console.log(err);
  }
}
Fetch("cairo");
  document.getElementById("search").addEventListener("input", function (e) {
    if (e.target.value.length < 3) return;
    Fetch(e.target.value);
    
  });
function cards(today, afterTomorrow, tomorrow,day4, day5 ,day6,day7, country ) {
    var CurrentWeather = '';
    CurrentWeather +=`
                        <div class="CurrentCityName  d-flex flex-column text-center justify-content-center align-items-center text-white">
                            <h2 class="h2CurrentCityName">
                                <i class="fa fa-location-arrow">
                                    
                                </i>
                                <span>${country}</span>
                            </h2>
                                <div class="day-date d-flex gap-2 align-items-center mb-2">
                                <span class = "text-center fs-5"><i class="fa-regular fa-calendar-days fs-4"></i> ${today.dayName} </span>
                                <span class = "text-center fs-5"> ${today.date}</span></div>
                            
                        </div>
                        <div class="CurrentweatherContent d-flex position-relative h-100 w-100 justify-content-center gap-2 align-items-start">
                            <div class="Weather-Degree">
                                <img src ="https://${today.temp.icon}" class = "w-100" alt="">
                            </div>
                            <div class="info">
                                <h1 class="Weather-Degree text-white">
                                    <i class="fa-solid  fa-temperature-high text-white"></i>
                                    ${today.temp.current}°C
                                </h1>
                                
                                <p class="weather-desc text-white mx-2 fw-bolder"><img src ="https://${today.temp.icon}" alt="">${today.temp.condition}</p>   
                            </div>

                        </div>
                                                     <div class="weather-details">
                                    <p class="text-white"><i class=" fa fa-water-ladder mx-2 mb-1"></i> Humidity ${today.temp.humidity}%</p>
                                    <p class="text-white"><i class=" fa fa-wind mx-2 mb-1"></i> Wind ${today.temp.maxwind} kph E</p>
                                </div>
                    </div>
                  </div>`
                  document.getElementById("data").innerHTML = CurrentWeather;
    
                  var Day1Weatherbutton3Days = ''
                  Day1Weatherbutton3Days+=
                   `
                   <div class="boxWeatherForecast">
                        <h5>${today.dayName}, ${today.date}</h5>
                        <div class="Weather-Degree mb-2">
                            <img src ="https://${today.temp.icon}" class = "w-25">
                        </div>
                        <h3>
 <p class="text-primary"><i class="fa-solid fa-temperature-high "></i> <span class="text-primary">${today.temp.max}°C</span></p>
                            <p class="text-primary fs-5"><i class="fa-solid fa-temperature-low fs-5"></i>  <span class="text-primary">${today.temp.min}°C</span></p>
                        <p class="weather-desc fw-bolder">${today.temp.condition}</p>
                        </h3>
                        <p class="text-wind"><i class=" fa fa-wind "></i> Wind ${today.temp.maxwind} kph E</p>
                        <p><i class=" fa fa-water-ladder mx-1 mb-2"></i> Humidity ${today.temp.humidity}%</p>
                    </div>
                  `
                  document.getElementById("boxWeatherForecast").innerHTML = Day1Weatherbutton3Days;
                  document.getElementById("boxWeatherForecast21").innerHTML = Day1Weatherbutton3Days;
                  document.getElementById("boxWeatherForecast31").innerHTML = Day1Weatherbutton3Days;
                var Day2Weatherbutton3Days = '';
                Day2Weatherbutton3Days += 
                    `
                    <div class="boxWeatherForecast">
                        <h5>${tomorrow.dayName}, ${tomorrow.date}</h5>
                        <div class="Weather-Degree mb-2">
                            <img src ="https://${tomorrow.temp.icon}" class = "w-25">
                        </div>
                        <h3>
                            <p class="text-primary"><i class="fa-solid fa-temperature-high "></i> <span class="text-primary">${tomorrow.temp.max}°C</span></p>
                            <p class="text-primary fs-5"><i class="fa-solid fa-temperature-low fs-5"></i>  <span class="text-primary">${tomorrow.temp.min}°C</span></p>
                        </h3>
                        <p class="weather-desc fw-bolder">${tomorrow.temp.condition}</p>
                        <p class="text-wind"><i class=" fa fa-wind "></i> Wind ${tomorrow.temp.maxwind} kph E</p>
                        <p><i class=" fa fa-water-ladder mx-1 mb-2"></i> Humidity ${tomorrow.temp.humidity}%</p>
        
                    </div>
                    ` 
                  document.getElementById("boxWeatherForecast2").innerHTML = Day2Weatherbutton3Days;
                  document.getElementById("boxWeatherForecast32").innerHTML = Day2Weatherbutton3Days;

                  var Day3Weatherbutton3Days = '';
                  Day3Weatherbutton3Days += 
                  `
                   <div class="boxWeatherForecast">
                        <h5>${afterTomorrow.dayName}, ${afterTomorrow.date}</h5>
                        <div class="Weather-Degree mb-2">
                            <img src ="https://${afterTomorrow.temp.icon}" class = "w-25">
                        </div>
                        <h3>
                            <p class="text-primary"><i class="fa-solid fa-temperature-high "></i> <span class="text-primary">${afterTomorrow.temp.max}°C</span></p>
                            <p class="text-primary fs-5"><i class="fa-solid fa-temperature-low fs-5"></i>  <span class="text-primary">${afterTomorrow.temp.min}°C</span></p>

                        </h3>
                        <p class="weather-desc fw-bolder">${afterTomorrow.temp.condition}</p>
                        <p class="text-wind"><i class=" fa fa-wind "></i> Wind ${afterTomorrow.temp.maxwind} mph E</p>
                        <p><i class=" fa fa-water-ladder mx-1 mb-1"></i> Humidity ${afterTomorrow.temp.humidity}%</p>
        
                    </div>`
                  document.getElementById("boxWeatherForecast3").innerHTML = Day3Weatherbutton3Days;
    
    }
function reset(){
        document.getElementById("search").value = null;
    }