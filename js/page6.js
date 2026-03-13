// countdown

const target = new Date("oct 1, 2024").getTime();

setInterval(()=>{

const now = new Date().getTime();

const diff = now - target;

const days = Math.floor(diff/(1000*60*60*24));
const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
const minutes = Math.floor((diff%(1000*60*60))/(1000*60));
const seconds = Math.floor((diff%(1000*60))/1000);

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;

},1000);


// scroll

function scrollToSection(id){

document.getElementById(id).scrollIntoView({
behavior:"smooth"
});

}


// توليد القلوب بشكل مستمر
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw"; // موضع عشوائي أفقي
  heart.style.fontSize = (10 + Math.random() * 20) + "px"; // حجم عشوائي
  heart.innerText = "❤️";

  document.getElementById("hearts-container").appendChild(heart);

  // إزالة القلب بعد انتهاء الحركة
  setTimeout(() => heart.remove(), 6000);
}

// توليد قلب كل نصف ثانية
setInterval(createHeart, 500);