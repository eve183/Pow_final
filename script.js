const formulario=document.getElementById("formulario");

if(formulario){

formulario.addEventListener("submit",function(e){

e.preventDefault();

let nombre=document.getElementById("nombre").value;
let correo=document.getElementById("correo").value;
let telefono=document.getElementById("telefono").value;
let mensaje=document.getElementById("mensaje").value;

if(nombre===""||correo===""||telefono===""||mensaje===""){
alert("Todos los campos son obligatorios");
return;
}

alert("Formulario enviado correctamente");

});

}

function cambiarTema(){

document.body.classList.toggle("oscuro");

if(document.body.classList.contains("oscuro")){
localStorage.setItem("tema","oscuro");
}else{
localStorage.setItem("tema","claro");
}

}

window.onload=function(){

if(localStorage.getItem("tema")==="oscuro"){
document.body.classList.add("oscuro");
}

}

fetch("https://api.open-meteo.com/v1/forecast?latitude=1.15&longitude=-76.65&current_weather=true")
.then(response=>response.json())
.then(data=>{

let clima=document.getElementById("clima");

if(clima){
clima.innerHTML=
`Temperatura actual: ${data.current_weather.temperature} °C`;
}

});