function verificar() {
    var data = new Date();
    var ano = data.getFullYear();
    var txtano = window.document.getElementById('txtano');
    var numano = Number(txtano.value);

    if (numano < 1909 || numano > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente!');
        window.location.reload();
    } else {
        var difano = ano - numano;
        var redsex = window.document.getElementsByName('radsex');
        var res = window.document.getElementById('res');
        var img = window.document.createElement('img');
        img.setAttribute('id', 'foto');

        if (redsex[0].checked) {
            var genero = 'masculino';
            if (difano < 4) {
                img.setAttribute('src', 'imagens/1 homem_bebe.png');
            } else if (difano < 13) {
                img.setAttribute('src', 'imagens/2 homem_crianca.png');
            } else if (difano < 21) {
                img.setAttribute('src', 'imagens/3 homem_jovem.png');
            } else if (difano < 41) {
                img.setAttribute('src', 'imagens/4 homem_adulto.png');
            } else if (difano < 60) {
                img.setAttribute('src', 'imagens/5 homem_meiaidade.png');
            } else {
                img.setAttribute('src', 'imagens/6 homem_idoso.png');
            }
        } else if (redsex[1].checked) {
            var genero = 'feminino';
            if (difano < 4) {
                img.setAttribute('src', 'imagens/1 mulher_bebe.png');
            } else if (difano < 13) {
                img.setAttribute('src', 'imagens/2 mulher_crianca.png');
            } else if (difano < 21) {
                img.setAttribute('src', 'imagens/3 mulher_jovem.png');
            } else if (difano < 41) {
                img.setAttribute('src', 'imagens/4 mulher_adulto.png');
            } else if (difano < 60) {
                img.setAttribute('src', 'imagens/5 mulher_meiaidade.png');
            } else {
                img.setAttribute('src', 'imagens/6 mulher_idoso.png');
            }
        }
    }

    res.innerHTML = `Detectamos uma pessoa do gênero ${genero} com ${difano} anos. <br>`;
    res.appendChild(img);
}