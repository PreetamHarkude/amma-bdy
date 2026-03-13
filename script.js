// ===== PAGE SEQUENCE =====

let heartInterval, sparkleInterval;

function openGift(){
const gift=document.querySelector(".gift");
gift.innerHTML="💥";

setTimeout(()=>{
showPage("letterPage");
typeLetter();

const music=document.getElementById("music");
if(music) music.play().catch(()=>{});

},800);
}

function goCake(){
showPage("cakePage");
}

function goQuiz(){
showPage("quizPage");
loadQuestion();
}

function goPhotos(){
showPage("photoPage");
startSlideshow();
}

function goFinal(){

showPage("finalPage");

const music=document.getElementById("music");
if(music && music.paused) music.play().catch(()=>{});

startHeartRain();
startFireworks();
startSparkles();
revealFinalMessage();

}

// ===== HELPER =====

function showPage(id){

document.querySelectorAll(".container, .finalPage").forEach(p=>{
p.classList.add("hidden");
});

document.getElementById(id).classList.remove("hidden");

}

// ===== LETTER =====

const letterMessage=`Mom, thank you for always loving and supporting me.
You are the most amazing mom in the world.
I’m so lucky to have you in my life.

I hope your birthday is full of happiness,
love, and beautiful moments.

Happy Birthday Amma 💖`;

function typeLetter(){

let i=0;
const speed=40;

const target=document.getElementById("letterText");
target.innerHTML="";

function type(){

if(i<letterMessage.length){

target.innerHTML+=letterMessage.charAt(i);
i++;

setTimeout(type,speed);

}

}

type();

}

// ===== CAKE =====

function blow(){

const candle=document.getElementById("bigCandle");
candle.innerHTML="✨";

alert("Make a birthday wish Amma 💖");

document.querySelector("#cakePage .btn").disabled=true;

}

// ===== QUIZ =====

const quizData=[

{question:"What is my favorite color?",answers:["Blue","Green","Red"],correct:0},

{question:"What food do I love the most?",answers:["Pizza","Puliyogare","Everything You Cook"],correct:2},

{question:"What sport do I like playing?",answers:["Cricket","Badminton","Football"],correct:1},

{question:"Who is the best mom in the world?",answers:["You","Someone else","No idea"],correct:0}

];

let currentQuestion=0;

function loadQuestion(){

const q=quizData[currentQuestion];

document.getElementById("question").innerText=q.question;

let buttons="";

q.answers.forEach((ans,i)=>{
buttons+=`<button class="btn" onclick="answer(${i})">${ans}</button>`;
});

document.getElementById("answers").innerHTML=buttons;

document.getElementById("result").innerText="";

}

function answer(choice){

if(choice===quizData[currentQuestion].correct){

document.getElementById("result").innerText="Correct Amma! 💖";

currentQuestion++;

if(currentQuestion<quizData.length){

setTimeout(()=>{loadQuestion();},1200);

}else{

setTimeout(()=>goPhotos(),1500);

}

}else{

document.getElementById("result").innerText="Oops! Try again Mummy 😄";

}

}

// ===== PHOTO SLIDESHOW =====

function startSlideshow(){

const photos=[
"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg",
"photo7.jpg",
"photo8.jpg",
"photo9.jpg",
"photo10.jpg",
"photo11.jpg"
];

const img=document.getElementById("photo");
const btn=document.getElementById("finalSurpriseBtn");

let i=0;

img.src=photos[0];

function nextPhoto(){

if(i < photos.length-1){

img.style.opacity="0";

setTimeout(()=>{

i++;

const newImg = new Image();
newImg.src = photos[i];

newImg.onload = () => {	
    img.src = newImg.src;
    img.style.opacity="1";   // moved inside onload
};

},1200);

}else{

clearInterval(slideshowInterval);
btn.classList.remove("hidden");
return;

}

}

slideshowInterval=setInterval(nextPhoto,3500);

}// ===== FINAL PAGE EFFECTS =====

function startHeartRain(){

heartInterval=setInterval(()=>{

const heart=document.createElement("div");

heart.className="rainHeart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),6000);

},200);

}

function startFireworks(){

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function createFirework(){

const x=Math.random()*canvas.width;
const y=Math.random()*canvas.height/2;

const colors=["#ff4d8d","#ffcc00","#33ffcc","#ff33aa","#66ccff","#ff9966"];

for(let i=0;i<50;i++){

particles.push({
x,y,
vx:(Math.random()-0.5)*8,
vy:(Math.random()-0.5)*8,
life:100,
color:colors[Math.floor(Math.random()*colors.length)],
radius:Math.random()*3+2
});

}

}

function animate(){

ctx.fillStyle="rgba(0,0,0,0.1)";
ctx.fillRect(0,0,canvas.width,canvas.height);

particles.forEach((p,idx)=>{

p.x+=p.vx;
p.y+=p.vy;
p.life--;

ctx.beginPath();
ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
ctx.fillStyle=p.color;
ctx.fill();

if(p.life<=0) particles.splice(idx,1);

});

requestAnimationFrame(animate);

}

setInterval(createFirework,900);

animate();

}

function startSparkles(){

const sparklesContainer=document.getElementById("sparkles");

sparkleInterval=setInterval(()=>{

const sparkle=document.createElement("div");

sparkle.className="sparkle";

sparkle.innerText="✨";

sparkle.style.left=Math.random()*window.innerWidth+"px";
sparkle.style.top=Math.random()*window.innerHeight+"px";

sparklesContainer.appendChild(sparkle);

setTimeout(()=>sparkle.remove(),2000);

},200);

}

function revealFinalMessage(){

const msg=document.querySelector(".finalMessage");

const lines=[
"I love you so much.",
"Thank you for always supporting me.",
"You mean the world to me.",
"",
"Hope this little surprise made you smile 💕"
];

msg.innerHTML="";

let i=0;

const interval=setInterval(()=>{

if(i<lines.length){

msg.innerHTML+=lines[i]+"<br>";

i++;

}else{

clearInterval(interval);

setTimeout(()=>{
document.getElementById("momGlow").classList.remove("hidden");
},800);

}

},800);

}
function startBackgroundHearts(){

const container=document.getElementById("bgHearts");

setInterval(()=>{

const heart=document.createElement("div");

heart.className="bgHeart";
heart.innerHTML="💗";

heart.style.left=Math.random()*100+"vw";
heart.style.animationDuration=(8+Math.random()*6)+"s";

container.appendChild(heart);

setTimeout(()=>heart.remove(),15000);

},700);

}

startBackgroundHearts();