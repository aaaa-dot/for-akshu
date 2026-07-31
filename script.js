// =========================
// Typing Effect
// =========================

const text =
"You're my happiness, my peace and my favourite person. ❤️";

let i = 0;

function typing() {

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();


// =========================
// Live Counter
// =========================

const startDate = new Date("January 1, 2025 00:00:00").getTime();

function updateCounter(){

const now = new Date().getTime();

const gap = now - startDate;

const days = Math.floor(gap/(1000*60*60*24));

const hours = Math.floor(
(gap%(1000*60*60*24))/(1000*60*60)
);

const minutes = Math.floor(
(gap%(1000*60*60))/(1000*60)
);

const seconds = Math.floor(
(gap%(1000*60))/1000
);

document.getElementById("days").innerHTML = days;

document.getElementById("hours").innerHTML = hours;

document.getElementById("minutes").innerHTML = minutes;

document.getElementById("seconds").innerHTML = seconds;

}

setInterval(updateCounter,1000);

updateCounter();


// =========================
// Music Button
// =========================

const music=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=function(){

if(!playing){

music.play();

musicBtn.innerHTML="⏸";

playing=true;

}else{

music.pause();

musicBtn.innerHTML="🎵";

playing=false;

}

}


// =========================
// Floating Hearts
// =========================

const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,350);


// =========================
// Scroll Reveal
// =========================

const reveal=document.querySelectorAll(
".paper,.card,.gallery img,.time div"
);

window.addEventListener("scroll",()=>{

reveal.forEach(item=>{

const top=item.getBoundingClientRect().top;

const h=window.innerHeight;

if(top<h-80){

item.classList.add("active");

}

});

});


// =========================
// Confetti Hearts
// =========================

document.getElementById("yes").onclick=function(){

for(let i=0;i<80;i++){

setTimeout(createHeart,i*40);

}

alert("Forever & Always ❤️\n\nI Love You Akshu 💖");

};


// =========================
// Sparkles
// =========================

for(let i=0;i<50;i++){

let s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

s.style.animationDelay=Math.random()*3+"s";

document.body.appendChild(s);

}