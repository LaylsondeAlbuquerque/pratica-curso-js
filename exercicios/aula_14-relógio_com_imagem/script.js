function carregar() {
var msg = window.document.getElementById("msg");
var img = window.document.getElementById("imagem");
var body = window.document.body;
var data = new Date();
var hora = data.getHours();
var minuto = data.getMinutes();

if (hora >= 0 && hora < 6) {
   img.src = "imagens/madrugada.png";
   msg.innerHTML = `Boa madrugada! Agora são ${hora} horas e ${minuto} minutos.`;
    body.style.background = "#38363f";
} else if (hora > 5 && hora < 12) {
    img.src = "imagens/manha.png";
    msg.innerHTML = `Bom dia! Agora são ${hora} horas e ${minuto} minutos.`;
    body.style.background = "#e2cd9f";
} else if (hora > 11 && hora < 18) {
    img.src = "imagens/tarde.png";
    msg.innerHTML = `Boa tarde! Agora são ${hora} horas e ${minuto} minutos.`;
    body.style.background = "#f0c040";
} else if (hora > 17 && hora < 24) {
    img.src = "imagens/noite.png";
    msg.innerHTML = `Boa noite! Agora são ${hora} horas e ${minuto} minutos.`;
    body.style.background = "#545158";
}
}