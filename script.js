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

function jawab(benar){

document
.getElementById("quizResult")
.innerHTML=
benar
? "🏆 Jawaban Benar!"
: "❌ Coba Lagi";

}