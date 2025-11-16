function contar() {

    // Pegando os valores dos inputs
var numIniTxt = window.document.getElementById("ini").value;
var numIni = Number(numIniTxt);
var numFimTxt = window.document.getElementById("fim").value;
var numFim = Number(numFimTxt);
var pss = window.document.getElementById("passo").value;
var numPss = Number(pss);
var res = window.document.getElementById("res");

// Verificando se os campos estão preenchidos
if (numIniTxt === '' || numFimTxt === '' || pss === '') {
    window.alert('Impossível contar! Preencha todos os campos.');
    res.innerHTML = 'Impossível contar! Preencha todos os campos.';
    return;
} else if (numPss <= 0) {
    window.alert('Passo inválido! Insira um número maior que 0.');
    res.innerHTML = 'Impossível contar! Passo inválido.';
    return;
} else if (numIni === numFim) {
    window.alert(`Contagem inválida! O valor inicial ${numIni} é igual ao valor final ${numFim}.`);
    res.innerHTML = `Por favor, insira valores diferentes para iniciar a contagem.`;
    return;

//contagem crescente
} else if (numIni < numFim) {
    res.innerHTML = 'Contado: <br>';
for (numIni; numIni <= numFim - numPss; numIni += numPss) {
    res.innerHTML += ` ${numIni} \u{1F449}`;
}
if (numIni === numFim) {
    res.innerHTML += ` ${numIni}`;
} else {
    res.innerHTML += ` ${numIni} | O próximo valor seria maior que o valor final ${numFim}.`
}

//contagem decrescente
} else if (numIni > numFim) {
    res.innerHTML = 'Contado: <br>';
for (numIni; numIni >= numFim + numPss; numIni -= numPss) {
    res.innerHTML += ` ${numIni} \u{1F449}`;
 }
if (numIni === numFim) {
    res.innerHTML += ` ${numIni}`;
} else {
    res.innerHTML += ` ${numIni} | próximo valor seria menor que o valor final ${numFim}.`
 }
} else {
    window.alert('[Erro] Contate o ADM');
}
}