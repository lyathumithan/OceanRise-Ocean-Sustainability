let time = 4;

const countdown = document.getElementById("countdown");

const timer = setInterval(function(){

time--;

if(time > 0){

countdown.textContent = "Entering site in " + time + "...";

}

else{

clearInterval(timer);

window.location.href = "home.html";

}

},1000);

function skipIntro(){

clearInterval(timer);

window.location.href = "home.html";

}