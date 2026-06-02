function show(id){
document.querySelectorAll("section")
.forEach(s=>s.classList.add("hidden"));

document.getElementById(id)
.classList.remove("hidden");
}

function toggleTheme(){
document.body.classList.toggle("light");
}

let score=0;
let current=0;

const questions=[
{
q:"2,4,8,16, ?",
a:["24","32","20"],
c:1
},
{
q:"5+7×2=?",
a:["24","19","14"],
c:1
},
{
q:"Agar barcha mushuklar hayvon bo'lsa...",
a:["Mushuk hayvon",
"Hayvon mushuk",
"Hech biri"],
c:0
}
];

function loadQuestion(){

if(current>=questions.length){
question.innerHTML="Test tugadi";
return;
}

let q=questions[current];

question.innerHTML=q.q;

answers.innerHTML="";

q.a.forEach((ans,i)=>{

let b=document.createElement("button");

b.innerText=ans;

b.onclick=()=>{

if(i===q.c){
score+=10;
}

document.getElementById("score")
.innerText=score;

current++;

loadQuestion();
};

answers.appendChild(b);

});
}

loadQuestion();

function analyze(){

let text=
document.getElementById("thought")
.value.toLowerCase();

let result="";

if(text.includes("haqiqat"))
result="Skeptik";

else if(text.includes("erkin"))
result="Idealist";

else if(text.includes("tajriba"))
result="Pragmatik";

else
result="Realist";

document.getElementById("result")
.innerText=
"Fikrlash turi: "+result;
}

function addPost(){

let text=
document.getElementById("postInput")
.value;

if(!text) return;

let posts=
JSON.parse(
localStorage.getItem("posts")
||"[]"
);

posts.unshift(text);

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

renderPosts();
}

function renderPosts(){

let posts=
JSON.parse(
localStorage.getItem("posts")
||"[]"
);

let html="";

posts.forEach((p,i)=>{

html+=`
<div class="post">
${p}
<br><br>
<button onclick="like(${i})">
❤️ ${getLikes(i)}
</button>
</div>
`;

});

document.getElementById("posts")
.innerHTML=html;
}

function like(id){

let likes=
JSON.parse(
localStorage.getItem("likes")
||"{}"
);

likes[id]=(likes[id]||0)+1;

localStorage.setItem(
"likes",
JSON.stringify(likes)
);

renderPosts();
}

function getLikes(id){

let likes=
JSON.parse(
localStorage.getItem("likes")
||"{}"
);

return likes[id]||0;
}

renderPosts();

// JOKE GENERATOR - External API Integration
let currentJoke = "";

async function getRandomJoke(){
document.getElementById("jokeText").innerText = "Hazil yuklanyapmiz... 🤔";

try {
const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
const data = await response.json();

if(data.joke) {
currentJoke = data.joke;
document.getElementById("jokeText").innerText = data.joke;
localStorage.setItem("lastJoke", data.joke);
} else if(data.setup && data.delivery) {
currentJoke = data.setup + " ... " + data.delivery;
document.getElementById("jokeText").innerText = currentJoke;
localStorage.setItem("lastJoke", currentJoke);
}
} catch(error) {
document.getElementById("jokeText").innerText = "Hazil yuklab bo'lmadi. Internet ulanishini tekshiring!";
console.error("Joke API Error:", error);
}
}

function shareJoke(){
if(!currentJoke) {
alert("Birinchi hazil olish kerak!");
return;
}

if(navigator.share) {
navigator.share({
title: "MindSphere - Hazil",
text: currentJoke,
url: window.location.href
}).catch(err => console.log("Share error:", err));
} else {
alert("Hazil: " + currentJoke);
}
}

function likeJoke(){
let jokeCount = parseInt(localStorage.getItem("jokeCount") || "0");
jokeCount++;
localStorage.setItem("jokeCount", jokeCount);
document.getElementById("jokeLikeCount").innerText = jokeCount;
alert("Hazil foydali bo'ldi! 😊");
}

// Sahifa yuklanganda
window.addEventListener("DOMContentLoaded", () => {
let lastJoke = localStorage.getItem("lastJoke");
if(lastJoke) {
currentJoke = lastJoke;
document.getElementById("jokeText").innerText = lastJoke;
} else {
getRandomJoke();
}

let jokeCount = localStorage.getItem("jokeCount") || "0";
document.getElementById("jokeLikeCount").innerText = jokeCount;
});
