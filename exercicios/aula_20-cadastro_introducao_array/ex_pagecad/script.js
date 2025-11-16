var users = [
    {nome: "Fulaninho de tal", email: "elmaildd@gmail.com", senha: "1234"}
];

function entrar() {
    var ie = window.document.getElementById('email').value;
    var is = window.document.getElementById('senha').value;
    var ue = users[0].email;
    var us = users[0].senha;

    if (ie == ue && is == us) {
        window.alert('ok')
    } else {
        window.alert('Email ou senha incorretos, por favor verifique e tente novamente.')
    }


};