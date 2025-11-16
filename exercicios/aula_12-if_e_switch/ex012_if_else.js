var agora = new Date();
var hora = agora.getHours();
var minuto = agora.getMinutes();
if (hora < 6) {
    console.log("Boa madrugada!");
    console.log(`Agora são ${hora}:${minuto} horas`);
} else if (hora < 12) {
    console.log("Bom dia!");
    console.log(`Agora são ${hora}:${minuto} horas`);
} else if (hora < 18) {
    console.log("Boa tarde!");
    console.log(`Agora são ${hora}:${minuto} horas`);
} else {
    console.log("Boa noite!");
    console.log(`Agora são ${hora}:${minuto} horas`);
}