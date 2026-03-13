function checkPassword(){

let pass = document.getElementById("password").value;

if(pass === "hafsa"){

window.location.href = "page2.html";

}

else{

document.getElementById("message").innerHTML = "كلمة السر خاطئة 🙂";

}

}

function togglePassword(){

let input = document.getElementById("password");

if(input.type === "password"){

input.type = "text";

}

else{

input.type = "password";

}

}