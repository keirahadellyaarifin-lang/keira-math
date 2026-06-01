function cekFungsi(){

const outputs=[];

const codomain=
document
.getElementById("codomain")
.value
.split(",");

const lines=
document
.getElementById("mapping")
.value
.trim()
.split("\n");

lines.forEach(line=>{

let pair=line.split(":");

if(pair.length===2){
outputs.push(
pair[1].trim()
);
}

});

const injektif=
outputs.length===
new Set(outputs).size;

const surjektif=
codomain.every(
x=>outputs.includes(x.trim())
);

let hasil="";

hasil+=
injektif
? "✅ Injektif<br>"
: "❌ Tidak Injektif<br>";

hasil+=
surjektif
? "✅ Surjektif<br>"
: "❌ Tidak Surjektif<br>";

hasil+=
(injektif&&surjektif)
? "<br>🎉 BIJEKTIF"
: "";

document
.getElementById("hasil")
.innerHTML=hasil;
}

const aSlider=
document.getElementById("aSlider");

const bSlider=
document.getElementById("bSlider");

const formula=
document.getElementById("formula");

function updateFormula(){

let a=aSlider.value;
let b=bSlider.value;

document.getElementById("aVal")
.innerText=a;

document.getElementById("bVal")
.innerText=b;

formula.innerHTML=
`f(x) = ${a}x + ${b}`;

}

aSlider.addEventListener(
"input",
updateFormula
);

bSlider.addEventListener(
"input",
updateFormula
);

const quizData = [

{
question:
`Domain = {1,2,3}
Kodomain = {a,b,c}

Pemetaan:
1:a
2:b
3:c

Termasuk fungsi apakah?`,

answers:[
"Injektif",
"Surjektif",
"Bijektif",
"Bukan Ketiganya"
],

correct:2
},

{
question:
`Domain = {1,2,3}
Kodomain = {a,b,c,d}

Pemetaan:
1:a
2:b
3:c

Termasuk fungsi apakah?`,

answers:[
"Injektif Saja",
"Surjektif Saja",
"Bijektif",
"Bukan Ketiganya"
],

correct:0
},

{
question:
`Domain = {1,2,3,4}
Kodomain = {a,b,c}

Pemetaan:
1:a
2:a
3:b
4:c

Termasuk fungsi apakah?`,

answers:[
"Injektif Saja",
"Surjektif Saja",
"Bijektif",
"Bukan Ketiganya"
],

correct:1
},

{
question:
`Domain = {1,2,3}
Kodomain = {a,b,c,d}

Pemetaan:
1:a
2:a
3:b

Termasuk fungsi apakah?`,

answers:[
"Injektif Saja",
"Surjektif Saja",
"Bijektif",
"Bukan Ketiganya"
],

correct:3
},

{
question:
`Pada sebuah website:

User1 → keira01
User2 → keira02
User3 → keira03

Jenis fungsi yang paling tepat adalah?`,

answers:[
"Injektif",
"Surjektif",
"Bijektif",
"Tidak Bisa Ditentukan"
],

correct:2
}

];

let currentQuestion=0;
let userAnswers=new Array(quizData.length).fill(null);

const question=document.getElementById("question");
const answers=document.getElementById("answers");
const questionNumber=document.getElementById("questionNumber");
const scoreContainer=document.getElementById("scoreContainer");
const nextBtn=document.getElementById("nextBtn");
const prevBtn=document.getElementById("prevBtn");
const resetBtn=document.getElementById("resetBtn");

function loadQuestion(){

const q=quizData[currentQuestion];

questionNumber.innerHTML=
`Soal ${currentQuestion+1} dari ${quizData.length}`;

question.innerHTML=q.question;

answers.innerHTML="";

q.answers.forEach((answer,index)=>{

const btn=document.createElement("button");

btn.classList.add("answer-btn");

btn.innerText=answer;

if(userAnswers[currentQuestion]===index){
btn.classList.add("selected");
}

btn.onclick=()=>{

userAnswers[currentQuestion]=index;

loadQuestion();

};

answers.appendChild(btn);

});

prevBtn.style.display=
currentQuestion===0
? "none"
: "block";

nextBtn.innerHTML=
currentQuestion===quizData.length-1
? "Selesai"
: "Selanjutnya ➡";

}

nextBtn.onclick=()=>{

if(currentQuestion<
quizData.length-1){

currentQuestion++;

loadQuestion();

}
else{

showResult();

}

};

prevBtn.onclick=()=>{

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

};

function showResult(){

let score=0;

quizData.forEach((q,index)=>{

if(userAnswers[index]===q.correct){

score++;

}

});

const nilai=
Math.round(
(score/quizData.length)*100
);

question.style.display="none";
answers.style.display="none";
questionNumber.style.display="none";
nextBtn.style.display="none";
prevBtn.style.display="none";

scoreContainer.innerHTML=
`
<h2>🎉 Quiz Selesai</h2>

<br>

<h2>Nilai: ${nilai}</h2>

<p>
Benar ${score}
dari ${quizData.length}
soal
</p>
`;

resetBtn.style.display="block";

}

resetBtn.onclick=()=>{

currentQuestion=0;

userAnswers=
new Array(quizData.length)
.fill(null);

question.style.display="block";
answers.style.display="block";
questionNumber.style.display="block";
nextBtn.style.display="block";
prevBtn.style.display="block";

scoreContainer.innerHTML="";

resetBtn.style.display="none";

loadQuestion();

};

loadQuestion();