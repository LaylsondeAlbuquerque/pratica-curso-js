function gerar() {
    var numtxt = window.document.getElementById("numero").value;
    var num = Number(numtxt);
    var n = 1
    var seletor = window.document.getElementById("tabela");
    
    if (numtxt === "") {
        window.alert("Por favor, digite um número!");
        window.location.reload();
        return;
    } else {
    seletor.innerHTML = '<option value=" ">Selecione uma opção:</option>';
    while (n <= 10) {
        var cal = num * n;
        seletor.innerHTML += `<option value="${cal}">${num} x ${n} = ${cal}</option>`;
        n++;
    }
    }
}

//Outra forma de fazer:
/* 
while (n <= 10) {
    let item = document.createElement("option");
    item.text = `${num} x ${n} = ${num*n}`;
    item.value = `${num * n}`;
    seletor.appendChild(item);
    n++;
}
*/

function mostrar() {
    var seletor = window.document.getElementById("tabela");
    var numsel = seletor.value;
    var texto = document.getElementById("mostrador");

    if (numsel !== " ") {
    texto.style.backgroundColor = "green";
    } else {
    texto.style.backgroundColor = "";
    }

    if (numsel) {
        texto.innerHTML = numsel;
    }

   
}