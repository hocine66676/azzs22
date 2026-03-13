let noCount = 0;
let yesScale = 1;

function yes(){

window.location.href = "page3.html";

}

function no(){

noCount++;

yesScale += 0.5;

document.getElementById("yesBtn").style.transform =
"scale(" + yesScale + ")";

if(noCount >= 3){

document.getElementById("noBtn").style.display = "none";

}

}