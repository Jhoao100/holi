/*==========================================================
PROJECT PRINCESS
script.js
PARTE 1
==========================================================*/

const loading=document.getElementById("loading");

const unlock=document.getElementById("unlockScreen");

const unlockText=document.getElementById("unlockText");

const music=document.getElementById("music");

const musicButton=document.getElementById("musicButton");

const openLetter=document.getElementById("openLetter");

const secretLetter=document.getElementById("secretLetter");

const hero=document.querySelector(".hero");

let step=0;

let unlocked=false;

/*==========================================================
LOADING
==========================================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

loading.style.opacity="0";

loading.style.pointerEvents="none";

setTimeout(()=>{

loading.remove();

},1000);

},2200);

});

/*==========================================================
LOCAL STORAGE
==========================================================*/

if(localStorage.getItem("tatianaUnlocked")==="true"){

unlock.style.display="none";

unlocked=true;

playMusic();

}

/*==========================================================
UNLOCK
==========================================================*/

let birthdaySelected=false;
let monthSelected=false;

const codeButtons=[
...document.querySelectorAll(".code")
];

const colorButtons=[
...document.querySelectorAll(".color")
];

codeButtons.forEach(button=>{

button.addEventListener("click",()=>{

const value=button.textContent.trim();

if(!birthdaySelected){

if(value==="20"){

birthdaySelected=true;

unlockText.innerHTML="Perfecto ❤️ Ahora el mes.";
unlockText.style.color="#ffd6eb";

}else{

wrong();

}

return;

}

if(!monthSelected){

if(value==="07"){

monthSelected=true;

unlockText.innerHTML="Ahora el color favorito.";
unlockText.style.color="#ffd6eb";

}else{

wrong();

}

}

});

});

colorButtons.forEach(button=>{

button.addEventListener("click",()=>{

if(!birthdaySelected || !monthSelected){

wrong();
return;

}

if(button.textContent.trim()==="Negro"){

success();

}else{

wrong();

}

});

});

/*==========================================================
WRONG
==========================================================*/

function wrong(){

step=0;

unlockText.innerHTML=

"Ups... intenta otra vez ❤️";

unlockText.style.color="#ff8ba7";

navigator.vibrate?.(150);

}

/*==========================================================
SUCCESS
==========================================================*/

function success(){

localStorage.setItem(

"tatianaUnlocked",

"true"

);

unlockText.innerHTML=

"Bienvenida, mi princesa ❤️";

unlockText.style.color="#a8ffd2";

unlock.querySelector(".unlockCard").style.transform="scale(1.05)";

setTimeout(()=>{

unlock.style.opacity="0";

unlock.style.pointerEvents="none";

setTimeout(()=>{

unlock.remove();

},900);

playMusic();

},1600);

}

/*==========================================================
MUSIC
==========================================================*/

function playMusic(){

music.currentTime=0;

music.volume=0.45;

const promise=music.play();

if(promise!==undefined){

promise.catch(()=>{

document.addEventListener("click",()=>{

music.play();

},{once:true});

});

}

musicButton.innerHTML="🔊";

}

let playing=true;

musicButton.onclick=()=>{

if(playing){

music.pause();

musicButton.innerHTML="🔈";

}else{

music.play();

musicButton.innerHTML="🔊";

}

playing=!playing;

};



/*==========================================================
REVEAL
==========================================================*/

const reveals=[

...document.querySelectorAll(

".reveal"

)

];

function reveal(){

reveals.forEach(el=>{

const top=

el.getBoundingClientRect().top;

if(top<window.innerHeight-100){

el.classList.add("active");

}

});

}

window.addEventListener(

"scroll",

reveal

);

reveal();

/*==========================================================
PARALLAX HERO
==========================================================*/

window.addEventListener(

"mousemove",

e=>{

const x=

(e.clientX/window.innerWidth-.5)*30;

const y=

(e.clientY/window.innerHeight-.5)*30;

document.querySelectorAll(

".heroBlur"

).forEach(el=>{

el.style.transform=

`translate(${x}px,${y}px)`;

});

});

/*==========================================================
SMOOTH NAV
==========================================================*/

document

.querySelectorAll("nav a")

.forEach(link=>{

link.onclick=e=>{

e.preventDefault();

const id=

link.getAttribute("href");

document

.querySelector(id)

.scrollIntoView({

behavior:"smooth"

});

};

});

/*==========================================================
PROJECT PRINCESS
script.js
PARTE 2
==========================================================*/

const sky=document.getElementById("sky");
const ctx=sky.getContext("2d");

let stars=[];

/*==========================================================
CANVAS SIZE
==========================================================*/

function resizeCanvas(){

sky.width=window.innerWidth;
sky.height=window.innerHeight;

}

resizeCanvas();

window.addEventListener(
"resize",
resizeCanvas
);

/*==========================================================
STAR CLASS
==========================================================*/

class Star{

constructor(){

this.reset();

}

reset(){

this.x=Math.random()*sky.width;

this.y=Math.random()*sky.height;

this.size=Math.random()*2+0.3;

this.alpha=Math.random();

this.speed=Math.random()*0.003+.001;

}

draw(){

ctx.beginPath();

ctx.arc(

this.x,

this.y,

this.size,

0,

Math.PI*2

);

ctx.fillStyle=

`rgba(255,255,255,${this.alpha})`;

ctx.fill();

}

update(){

this.alpha+=this.speed;

if(this.alpha>=1){

this.speed*=-1;

}

if(this.alpha<=.15){

this.speed*=-1;

}

this.draw();

}

}

/*==========================================================
CREATE STARS
==========================================================*/

for(let i=0;i<260;i++){

stars.push(

new Star()

);

}

/*==========================================================
SHOOTING STAR
==========================================================*/

function shootingStar(){

const star=document.createElement("div");

star.className="shooting";

star.style.left=

Math.random()*window.innerWidth+"px";

star.style.top=

Math.random()*300+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},3000);

}

setInterval(

shootingStar,

9000

);

/*==========================================================
CANVAS LOOP
==========================================================*/

function animateSky(){

ctx.clearRect(

0,

0,

sky.width,

sky.height

);

stars.forEach(star=>{

star.update();

});

requestAnimationFrame(

animateSky

);

}

animateSky();

/*==========================================================
PARTICLES
==========================================================*/

const particles=document.getElementById("particles");

function createParticle(){

const p=document.createElement("div");

p.className="particle";

p.style.left=

Math.random()*100+"vw";

p.style.animationDuration=

8+Math.random()*10+"s";

p.style.opacity=

Math.random()*.5;

particles.appendChild(p);

setTimeout(()=>{

p.remove();

},18000);

}

for(let i=0;i<45;i++){

createParticle();

}

setInterval(

createParticle,

500

);

/*==========================================================
PETALS
==========================================================*/

const petals=document.getElementById("petals");

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.style.left=

Math.random()*100+"vw";

petal.style.animationDuration=

10+Math.random()*10+"s";

petal.style.transform=

`scale(${.5+Math.random()})`;

petals.appendChild(

petal

);

setTimeout(()=>{

petal.remove();

},22000);

}

for(let i=0;i<25;i++){

createPetal();

}

setInterval(

createPetal,

1200

);

/*==========================================================
HEARTS
==========================================================*/

const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="♡";

heart.style.left=

Math.random()*100+"vw";

heart.style.fontSize=

14+Math.random()*22+"px";

heart.style.animationDuration=

12+Math.random()*12+"s";

hearts.appendChild(

heart

);

setTimeout(()=>{

heart.remove();

},26000);

}

for(let i=0;i<20;i++){

createHeart();

}

setInterval(

createHeart,

1800

);

/*==========================================================
MIST
==========================================================*/

const mist=document.getElementById("mist");

function createMist(){

const cloud=document.createElement("div");

cloud.className="mist";

cloud.style.left=

Math.random()*100+"vw";

cloud.style.top=

Math.random()*100+"vh";

cloud.style.opacity=

Math.random()*.3;

cloud.style.animationDuration=

20+Math.random()*20+"s";

mist.appendChild(

cloud

);

setTimeout(()=>{

cloud.remove();

},40000);

}

for(let i=0;i<6;i++){

createMist();

}

setInterval(

createMist,

6000

);

/*==========================================================
PROJECT PRINCESS
script.js
PARTE 3
==========================================================*/

/*==========================================================
BUTTERFLIES
==========================================================*/

const butterflyImages=[
"assets/stickers/butterfly.png"
];

function createButterfly(){

const butterfly=document.createElement("div");

butterfly.className="butterfly";

butterfly.style.backgroundImage=
`url(${butterflyImages[0]})`;

butterfly.style.left=
Math.random()*100+"vw";

butterfly.style.top=
Math.random()*100+"vh";

butterfly.style.width=
25+Math.random()*35+"px";

butterfly.style.height=
butterfly.style.width;

butterfly.style.animationDuration=
6+Math.random()*6+"s";

document.body.appendChild(butterfly);

let x=parseFloat(butterfly.style.left);
let y=parseFloat(butterfly.style.top);

const speedX=(Math.random()-.5)*0.35;
const speedY=(Math.random()-.5)*0.25;

function fly(){

x+=speedX;
y+=speedY;

if(x<-5)x=105;
if(x>105)x=-5;

if(y<-5)y=105;
if(y>105)y=-5;

butterfly.style.left=x+"vw";
butterfly.style.top=y+"vh";

requestAnimationFrame(fly);

}

fly();

}

for(let i=0;i<5;i++){

createButterfly();

}

/*==========================================================
TOUCH HEARTS
==========================================================*/

function createTouchHeart(x,y){

const heart=document.createElement("div");

heart.innerHTML="❤";

heart.style.position="fixed";
heart.style.left=x+"px";
heart.style.top=y+"px";
heart.style.color="#ffd6eb";
heart.style.fontSize="24px";
heart.style.pointerEvents="none";
heart.style.zIndex="99999";
heart.style.transition="1s";

document.body.appendChild(heart);

requestAnimationFrame(()=>{

heart.style.transform=
"translateY(-90px) scale(1.6)";

heart.style.opacity="0";

});

setTimeout(()=>{

heart.remove();

},1000);

}

document.addEventListener("click",e=>{

createTouchHeart(

e.clientX,

e.clientY

);

});

document.addEventListener("touchstart",e=>{

const t=e.touches[0];

createTouchHeart(

t.clientX,

t.clientY

);

});

/*==========================================================
CURSOR GLOW
==========================================================*/

const cursor=document.createElement("div");

cursor.style.position="fixed";
cursor.style.width="18px";
cursor.style.height="18px";
cursor.style.borderRadius="50%";
cursor.style.background="rgba(255,215,235,.35)";
cursor.style.filter="blur(8px)";
cursor.style.pointerEvents="none";
cursor.style.zIndex="999999";
cursor.style.transition=".05s";

document.body.appendChild(cursor);

document.addEventListener("mousemove",e=>{

cursor.style.left=e.clientX-9+"px";
cursor.style.top=e.clientY-9+"px";

});

/*==========================================================
PHOTO ANIMATION
==========================================================*/

const photos=[

...document.querySelectorAll(".photo")

];

photos.forEach(photo=>{

photo.addEventListener("mouseenter",()=>{

photo.style.transform=

"translateY(-15px) rotate(-2deg)";

});

photo.addEventListener("mouseleave",()=>{

photo.style.transform="";

});

});

/*==========================================================
TYPEWRITER
==========================================================*/

const writer=document.querySelector(".letterBox p");

const originalText=writer.innerHTML;

writer.innerHTML="";

let index=0;

function typeWriter(){

if(index<originalText.length){

writer.innerHTML+=originalText.charAt(index);

index++;

setTimeout(typeWriter,22);

}

}

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

typeWriter();

observer.disconnect();

}

});

});

observer.observe(writer);

/*==========================================================
MUSIC ROTATION
==========================================================*/

let rotate=0;

function rotateMusic(){

if(!music.paused){

rotate+=.5;

musicButton.style.transform=

`rotate(${rotate}deg)`;

}

requestAnimationFrame(

rotateMusic

);

}

rotateMusic();

/*==========================================================
NAV EFFECT
==========================================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>100){

document.querySelector("nav").style.background=

"rgba(5,5,10,.65)";

document.querySelector("nav").style.padding=

"15px 45px";

}else{

document.querySelector("nav").style.background=

"rgba(0,0,0,.12)";

document.querySelector("nav").style.padding=

"22px 60px";

}

});

/*==========================================================
PARALLAX
==========================================================*/

const parallaxItems=[

...document.querySelectorAll(

".parallax"

)

];

window.addEventListener("scroll",()=>{

const y=window.scrollY;

parallaxItems.forEach(item=>{

const speed=item.dataset.speed||0.08;

item.style.transform=

`translateY(${y*speed}px)`;

});

});

/*==========================================================
PROJECT PRINCESS
script.js
PARTE 4
==========================================================*/

/*==========================================================
LETTER ANIMATION
==========================================================*/

const hiddenLetter=document.getElementById("secretLetter");

if(hiddenLetter){

hiddenLetter.style.maxHeight="0px";
hiddenLetter.style.opacity="0";
hiddenLetter.style.overflow="hidden";
hiddenLetter.style.transition="all .8s ease";

}

if(openLetter){

openLetter.onclick=()=>{

const opened=

hiddenLetter.classList.contains("opened");

if(opened){

hiddenLetter.classList.remove("opened");

hiddenLetter.style.maxHeight="0px";
hiddenLetter.style.opacity="0";

openLetter.innerHTML="Abrir carta";

}else{

hiddenLetter.classList.add("opened");

hiddenLetter.style.maxHeight="1500px";
hiddenLetter.style.opacity="1";

openLetter.innerHTML="Cerrar carta";

}

};

}

/*==========================================================
SCROLL PROGRESS
==========================================================*/

const progress=document.createElement("div");

progress.style.position="fixed";
progress.style.top="0";
progress.style.left="0";
progress.style.height="3px";
progress.style.width="0%";
progress.style.zIndex="999999";
progress.style.background="linear-gradient(90deg,#ffd6eb,#c9a7ff)";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const scroll=

window.scrollY;

const height=

document.body.scrollHeight-window.innerHeight;

const percentage=

(scroll/height)*100;

progress.style.width=

percentage+"%";

});

/*==========================================================
SECTION REVEAL
==========================================================*/

const sections=[

...document.querySelectorAll("section")

];

const sectionObserver=

new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(90px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards",

easing:"ease"

});

}

});

},

{

threshold:.18

}

);

sections.forEach(section=>{

section.style.opacity="0";

sectionObserver.observe(section);

});

/*==========================================================
QUOTE ANIMATION
==========================================================*/

const quotes=[

...document.querySelectorAll(".quote")

];

quotes.forEach((quote,index)=>{

quote.style.opacity="0";

quote.style.transform="translateY(60px)";

setTimeout(()=>{

quote.style.transition=".8s";

},300);

});

const quoteObserver=

new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const index=

quotes.indexOf(entry.target);

setTimeout(()=>{

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

},index*180);

}

});

},

{

threshold:.2

}

);

quotes.forEach(q=>{

quoteObserver.observe(q);

});

/*==========================================================
PHOTO LIGHT
==========================================================*/

photos.forEach(photo=>{

const light=document.createElement("div");

light.style.position="absolute";

light.style.inset="0";

light.style.background=

"linear-gradient(120deg,transparent,rgba(255,255,255,.18),transparent)";

light.style.transform=

"translateX(-200%)";

light.style.transition=".8s";

photo.appendChild(light);

photo.addEventListener("mouseenter",()=>{

light.style.transform="translateX(220%)";

});

photo.addEventListener("mouseleave",()=>{

light.style.transform="translateX(-200%)";

});

});

/*==========================================================
HERO LIGHT
==========================================================*/

window.addEventListener("scroll",()=>{

const opacity=

Math.max(

0,

1-window.scrollY/700

);

hero.style.opacity=opacity;

});

/*==========================================================
NAV ACTIVE
==========================================================*/

const navLinks=[

...document.querySelectorAll("nav a")

];

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=

section.offsetTop-180;

if(window.scrollY>=top){

current=section.id;

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(

link.getAttribute("href")==="#"+current

){

link.classList.add("active");

}

});

});

/*==========================================================
CONSTELLATIONS
==========================================================*/

function randomConstellation(){

const canvas=document.createElement("canvas");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

canvas.style.position="fixed";
canvas.style.inset="0";
canvas.style.pointerEvents="none";
canvas.style.zIndex="-14";

document.body.appendChild(canvas);

const c=canvas.getContext("2d");

const points=[];

for(let i=0;i<10;i++){

points.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height

});

}

function draw(){

c.clearRect(

0,

0,

canvas.width,

canvas.height

);

c.strokeStyle=

"rgba(255,255,255,.08)";

c.lineWidth=1;

for(let i=0;i<points.length-1;i++){

c.beginPath();

c.moveTo(

points[i].x,

points[i].y

);

c.lineTo(

points[i+1].x,

points[i+1].y

);

c.stroke();

}

requestAnimationFrame(draw);

}

draw();

}

randomConstellation();

/*==========================================================
END PART 4
==========================================================*/

/*==========================================================
PROJECT PRINCESS
script.js
PARTE 5
==========================================================*/

/*==========================================================
DECORATIVE STICKERS
==========================================================*/

const stickerList=[
"flower.png",
"moon.png",
"star.png",
"heart.png"
];

function createSticker(){

const sticker=document.createElement("img");

sticker.src=
"assets/stickers/"+stickerList[
Math.floor(Math.random()*stickerList.length)
];

sticker.style.position="fixed";

sticker.style.width=
20+Math.random()*35+"px";

sticker.style.left=
Math.random()*100+"vw";

sticker.style.top="-60px";

sticker.style.pointerEvents="none";

sticker.style.opacity=.18;

sticker.style.zIndex="-4";

sticker.style.transition="transform .3s";

document.body.appendChild(sticker);

const speed=1+Math.random()*2;

let x=parseFloat(sticker.style.left);

let y=-60;

let rotate=Math.random()*360;

function fall(){

y+=speed;

x+=Math.sin(y/80)*0.4;

rotate+=.6;

sticker.style.top=y+"px";

sticker.style.left=x+"vw";

sticker.style.transform=

`rotate(${rotate}deg)`;

if(y<window.innerHeight+80){

requestAnimationFrame(fall);

}else{

sticker.remove();

}

}

fall();

}

for(let i=0;i<12;i++){

createSticker();

}

setInterval(

createSticker,

2200

);

/*==========================================================
RANDOM GLOW
==========================================================*/

function randomGlow(){

const glow=document.createElement("div");

glow.style.position="fixed";

glow.style.width="220px";

glow.style.height="220px";

glow.style.borderRadius="50%";

glow.style.filter="blur(120px)";

glow.style.pointerEvents="none";

glow.style.opacity=".08";

glow.style.zIndex="-18";

glow.style.background=

Math.random()>.5

?

"#ffb8d8"

:

"#caa7ff";

glow.style.left=

Math.random()*100+"vw";

glow.style.top=

Math.random()*100+"vh";

document.body.appendChild(glow);

setTimeout(()=>{

glow.remove();

},12000);

}

setInterval(

randomGlow,

4500

);

/*==========================================================
PHOTO TILT
==========================================================*/

photos.forEach(photo=>{

photo.addEventListener("mousemove",e=>{

const rect=

photo.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

const rx=

-(y-rect.height/2)/18;

const ry=

(x-rect.width/2)/18;

photo.style.transform=

`perspective(900px)
rotateX(${rx}deg)
rotateY(${ry}deg)
translateY(-10px)`;

});

photo.addEventListener("mouseleave",()=>{

photo.style.transform="";

});

});

/*==========================================================
FLOATING QUOTES
==========================================================*/

quotes.forEach(q=>{

const random=

3+Math.random()*5;

q.style.animation=

`floating ${random}s ease-in-out infinite`;

});

/*==========================================================
SCROLL TITLE
==========================================================*/

document.querySelectorAll("h2").forEach(title=>{

window.addEventListener("scroll",()=>{

const rect=

title.getBoundingClientRect();

if(rect.top<window.innerHeight){

title.style.opacity="1";

title.style.transform="translateY(0)";

}else{

title.style.opacity=".25";

}

});

});

/*==========================================================
LOVE COUNTER
==========================================================*/

const counter=document.createElement("div");

counter.style.position="fixed";

counter.style.left="25px";

counter.style.bottom="25px";

counter.style.padding="10px 18px";

counter.style.borderRadius="999px";

counter.style.background="rgba(255,255,255,.06)";

counter.style.backdropFilter="blur(12px)";

counter.style.color="#fff";

counter.style.fontSize="13px";

counter.style.zIndex="999";

counter.innerHTML="❤️ 0";

document.body.appendChild(counter);

let love=0;

setInterval(()=>{

love++;

counter.innerHTML=

"❤️ "+love;

},1000);

/*==========================================================
BUTTON RIPPLE
==========================================================*/

document.querySelectorAll("button,.button").forEach(btn=>{

btn.addEventListener("click",e=>{

const ripple=document.createElement("span");

ripple.style.position="absolute";

ripple.style.width="10px";

ripple.style.height="10px";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,255,255,.4)";

ripple.style.left=e.offsetX+"px";

ripple.style.top=e.offsetY+"px";

ripple.style.transform="scale(0)";

ripple.style.pointerEvents="none";

ripple.style.transition=".6s";

btn.style.position="relative";

btn.style.overflow="hidden";

btn.appendChild(ripple);

requestAnimationFrame(()=>{

ripple.style.transform="scale(25)";

ripple.style.opacity="0";

});

setTimeout(()=>{

ripple.remove();

},600);

});

});

/*==========================================================
DAY MESSAGE
==========================================================*/

const greetings=[

"Hola, mi princesa ❤️",

"Espero que hoy sonrías.",

"Siempre serás especial.",

"Gracias por existir.",

"Qué bonita eres."

];

const greeting=document.createElement("div");

greeting.style.position="fixed";

greeting.style.top="90px";

greeting.style.right="20px";

greeting.style.padding="14px 20px";

greeting.style.borderRadius="18px";

greeting.style.background="rgba(255,255,255,.05)";

greeting.style.backdropFilter="blur(15px)";

greeting.style.color="white";

greeting.style.zIndex="999";

greeting.innerHTML=

greetings[

Math.floor(

Math.random()*greetings.length

)

];

document.body.appendChild(greeting);

setTimeout(()=>{

greeting.style.opacity="0";

},6000);

/*==========================================================
END PART 5
==========================================================*/

/*==========================================================
PROJECT PRINCESS
script.js
PARTE 6
==========================================================*/

/*==========================================================
TYPEWRITER AVANZADO
==========================================================*/

const typingBlocks=[
...document.querySelectorAll(".typewriter")
];

typingBlocks.forEach(block=>{

const text=block.innerHTML;

block.innerHTML="";

let index=0;

function write(){

if(index<text.length){

block.innerHTML+=text.charAt(index);

index++;

setTimeout(write,18);

}

}

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

write();

observer.disconnect();

}

});

},{threshold:.45});

observer.observe(block);

});

/*==========================================================
HEART CURSOR TRAIL
==========================================================*/

function trail(x,y){

const heart=document.createElement("div");

heart.innerHTML="♡";

heart.style.position="fixed";

heart.style.left=x+"px";

heart.style.top=y+"px";

heart.style.fontSize="14px";

heart.style.color="#ffd6eb";

heart.style.pointerEvents="none";

heart.style.opacity=".5";

heart.style.transition="all 1.2s ease";

heart.style.zIndex="99999";

document.body.appendChild(heart);

requestAnimationFrame(()=>{

heart.style.transform="translateY(-60px) scale(2)";

heart.style.opacity="0";

});

setTimeout(()=>{

heart.remove();

},1200);

}

let lastMove=0;

document.addEventListener("mousemove",e=>{

const now=Date.now();

if(now-lastMove>40){

trail(e.clientX,e.clientY);

lastMove=now;

}

});

/*==========================================================
DOUBLE TAP HEART
==========================================================*/

let lastTap=0;

document.addEventListener("touchend",e=>{

const now=Date.now();

if(now-lastTap<300){

const t=e.changedTouches[0];

for(let i=0;i<12;i++){

setTimeout(()=>{

createTouchHeart(

t.clientX+(Math.random()*80-40),

t.clientY+(Math.random()*80-40)

);

},i*40);

}

}

lastTap=now;

});

/*==========================================================
LETTER GLOW
==========================================================*/

document.querySelectorAll(

".letterBox,.futureCard,#secretLetter"

).forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow=

"0 30px 90px rgba(255,180,220,.25)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow="";

});

});

/*==========================================================
PHOTO OPEN
==========================================================*/

photos.forEach(photo=>{

photo.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";

overlay.style.inset="0";

overlay.style.background="rgba(0,0,0,.9)";

overlay.style.display="flex";

overlay.style.justifyContent="center";

overlay.style.alignItems="center";

overlay.style.zIndex="999999";

const img=document.createElement("img");

img.src=photo.querySelector("img").src;

img.style.maxWidth="90%";

img.style.maxHeight="90%";

img.style.borderRadius="20px";

img.style.boxShadow="0 30px 80px rgba(0,0,0,.6)";

overlay.appendChild(img);

overlay.onclick=()=>overlay.remove();

document.body.appendChild(overlay);

});

});

/*==========================================================
STAR HEART
==========================================================*/

function heartConstellation(){

const canvas=document.createElement("canvas");

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

canvas.style.position="fixed";

canvas.style.inset="0";

canvas.style.pointerEvents="none";

canvas.style.zIndex="-13";

document.body.appendChild(canvas);

const c=canvas.getContext("2d");

const points=[];

for(let t=0;t<Math.PI*2;t+=0.18){

const x=16*Math.pow(Math.sin(t),3);

const y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);

points.push({

x:canvas.width/2+x*18,

y:canvas.height/2-y*18

});

}

function draw(){

c.clearRect(0,0,canvas.width,canvas.height);

c.fillStyle="rgba(255,220,235,.9)";

points.forEach(p=>{

c.beginPath();

c.arc(p.x,p.y,2,0,Math.PI*2);

c.fill();

});

requestAnimationFrame(draw);

}

draw();

}

/*==========================================================
SHOW HEART ONLY AT END
==========================================================*/

let heartCreated=false;

window.addEventListener("scroll",()=>{

if(

window.scrollY>

document.body.scrollHeight-

window.innerHeight-300

){

if(!heartCreated){

heartConstellation();

heartCreated=true;

}

}

});

/*==========================================================
RANDOM LOVE MESSAGE
==========================================================*/

const messages=[

"Siempre serás mi princesa ❤️",

"Gracias por existir.",

"Eres mi lugar favorito.",

"Te extraño.",

"Ojalá algún día leas todo esto.",

"Tu sonrisa siempre será mi paz.",

"Nunca dejaré de desearte lo mejor."

];

function floatingMessage(){

const msg=document.createElement("div");

msg.innerHTML=

messages[

Math.floor(Math.random()*messages.length)

];

msg.style.position="fixed";

msg.style.left=

Math.random()*70+10+"vw";

msg.style.bottom="-80px";

msg.style.color="white";

msg.style.opacity=".25";

msg.style.pointerEvents="none";

msg.style.fontFamily="'Cormorant Garamond',serif";

msg.style.fontSize="22px";

msg.style.transition="all 10s linear";

msg.style.zIndex="-2";

document.body.appendChild(msg);

requestAnimationFrame(()=>{

msg.style.bottom="120vh";

});

setTimeout(()=>{

msg.remove();

},10000);

}

setInterval(

floatingMessage,

7000

);

/*==========================================================
END PART 6
==========================================================*/