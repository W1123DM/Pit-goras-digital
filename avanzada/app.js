// ===============================
// ⚙️ DATOS
// ===============================
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let usuarioActual;
let a,b,respuestaCorrecta,score=0;

// ===============================
// 🔐 IA + AUTO SISTEMA
// ===============================
let modoDev=false;
let memoriaErrores=JSON.parse(localStorage.getItem("memoriaErrores"))||{};

window.addEventListener("keydown",(e)=>{
  if(e.ctrlKey && e.shiftKey && e.key==="D"){
    let clave=prompt("Clave dev:");
    if(clave==="1234"){
      modoDev=true;
      crearPanelEstado();
      logEstado("Modo dev activo");
    }
  }
});

function crearPanelEstado(){
  let panel=document.createElement("div");
  panel.id="panelEstado";
  panel.style.cssText="position:fixed;bottom:10px;right:10px;width:300px;height:200px;background:black;color:#0f0;font-size:12px;padding:10px;overflow:auto;z-index:9999;";
  document.body.appendChild(panel);
}

function logEstado(msg){
  if(!modoDev) return;
  let panel=document.getElementById("panelEstado");
  let d=document.createElement("div");
  d.textContent=msg;
  panel.appendChild(d);
  panel.scrollTop=panel.scrollHeight;
}

// ===============================
// 🤖 IA ERRORES
// ===============================
function analizarError(e){
  e=e.toLowerCase();
  if(e.includes("undefined")) return "Variable no definida";
  if(e.includes("null")) return "Valor nulo";
  return "Error general";
}

function aprenderError(e){
  if(!memoriaErrores[e]) memoriaErrores[e]=1;
  else memoriaErrores[e]++;
  localStorage.setItem("memoriaErrores",JSON.stringify(memoriaErrores));
}

window.onerror=function(msg){
  logEstado("Error: "+msg);
  logEstado(analizarError(msg));
  aprenderError(msg);
  repararSistema();
};

// ===============================
// 🔄 Reparacion automatica
// ===============================
function repararSistema(){
  logEstado("Reparando...");
  try{
    iniciarApp();
  }catch{
    location.reload();
  }
}

// ===============================
// LOGIN
// ===============================
function entrar(){
  let nombre=document.getElementById("nombre").value;
  let apellido=document.getElementById("apellido").value;

  if(nombre===""||apellido==="") return alert("Completa datos");

  usuarioActual={nombre,apellido,puntos:0,grupo:Math.floor(usuarios.length/4)+1};
  usuarios.push(usuarioActual);

  localStorage.setItem("usuarios",JSON.stringify(usuarios));

  document.getElementById("login").style.display="none";
  document.getElementById("app").style.display="block";

  document.getElementById("bienvenida").innerText=`Hola ${nombre}`;
  document.getElementById("grupoUser").innerText=`Grupo ${usuarioActual.grupo}`;

  iniciarApp();
}

// ===============================
// APP
// ===============================
function iniciarApp(){
  nuevoEjercicio();
  mostrarRanking();
  actualizarTop();
  dibujar();
}

// ===============================
// EJERCICIO
// ===============================
function nuevoEjercicio(){
  a=Math.random()*20;
  b=Math.random()*20;
  respuestaCorrecta=Math.sqrt(a*a+b*b);

  document.getElementById("pregunta").innerText=`a=${a.toFixed(1)}, b=${b.toFixed(1)}`;
}

function verificar(){
  let user=parseFloat(document.getElementById("respuesta").value);

  if(Math.abs(user-respuestaCorrecta)<0.5){
    score++;
    document.getElementById("resultado").innerText="Correcto";
  }else{
    document.getElementById("resultado").innerText="Incorrecto";
  }
}

// ===============================
// RANKING
// ===============================
function mostrarRanking(){
  let html="";
  usuarios.forEach(u=>{
    html+=`${u.nombre} - ${u.puntos}<br>`;
  });
  document.getElementById("ranking").innerHTML=html;
}

function actualizarTop(){
  if(usuarios.length>0){
    let top=usuarios.sort((a,b)=>b.puntos-a.puntos)[0];
    document.getElementById("topUser").innerText=top.nombre;
  }
}

// ===============================
// CANVAS
// ===============================
window.onload=()=>{
  const canvas=document.getElementById("canvas");
  const ctx=canvas.getContext("2d");

  window.dibujar=function(){
    let a=parseFloat(document.getElementById("a").value);
    let b=parseFloat(document.getElementById("b").value);

    document.getElementById("valA").innerText=a;
    document.getElementById("valB").innerText=b;

    ctx.clearRect(0,0,300,300);

    ctx.beginPath();
    ctx.moveTo(50,250);
    ctx.lineTo(50+a,250);
    ctx.lineTo(50+a,250-b);
    ctx.closePath();
    ctx.strokeStyle="#0f0";
    ctx.stroke();
  };

  document.getElementById("a").addEventListener("input",dibujar);
  document.getElementById("b").addEventListener("input",dibujar);
};