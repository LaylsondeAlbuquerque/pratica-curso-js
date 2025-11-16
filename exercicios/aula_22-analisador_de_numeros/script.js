// MINHA RESOLUÇÃO DO DESAFIO

//INTERAÇÕES COM O INPUT N
const n = window.document.getElementById('n')

n.addEventListener ('input', digitando)
n.addEventListener ('blur', saindo)

function digitando() {
    n.style.width = "80px"
    n.placeholder = ""
};
function saindo() {
    if (n.value === "") {
    n.style.width = "300px"
    n.placeholder = "DIGITE UM NÚMERO ENTRE 1 E 100"
    };
};

//BOTÃO LIMPAR
const lim = window.document.getElementById('lim')

lim.addEventListener('click', limpar)

function limpar() {
    window.location.reload()
}

//INSERIR NO SELECT
const add = window.document.getElementById('add')
const caixa = window.document.getElementById('caixa')
const opcoes = caixa.options
const p = window.document.getElementById('paragrafo')

add.addEventListener('click', adicionar)
n.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        adicionar()
    }
})

function adicionar() {
    let num = Number(n.value)
    let existe = false
    
    //verificando se o número já existe.
    for (let i = 0; i < opcoes.length; i++) {
        let op = opcoes[i].value
        if (op == num) {
            existe = true
            break
        }
    }

    if (n.value === "" || num < 1 || num > 100) {
        //verificando se dá dentro dos padrões estabelecidos.
        alert('Por favor, digite um número entre 1 e 100.')
    } else if (existe) {
        //dando o alerta caso o número já exista.
        alert('Esse número já existe, por favor adicione outro.')
        
    } else {
        //adicionando número
        let intemCriado = document.createElement('option')
        intemCriado.value = num
        intemCriado.text = num
        caixa.appendChild(intemCriado)
    }
    n.value = ""
    n.focus()
    p.innerHTML = ""
}

//Finalizar com análise e calculos
const fim = window.document.getElementById('fim')

fim.addEventListener('click', finalizar)

function finalizar() {
    let tudo = []
    //verificações
    if (opcoes.length == 0) {
        alert('Por favor, adicione algum número.')
    } else if (opcoes.length == 1) {
        p.innerHTML = `Por favor, adicione mais de um número.`
    } else {
        //criando a variável com todos os números.
        for (let i = 0; i < opcoes.length; i++) {
            tudo.push(opcoes[i].value)
        }
        //fazendo as operações
        tudo.sort()
        let quant = tudo.length
        let maior = tudo[quant-1]
        let menor = tudo[0]
        let soma = tudo.reduce(function(total, valorAtual) {return total + Number(valorAtual)}, 0)
        let media = soma / quant
        //mostrando o resultado.
        p.innerHTML = `Dos ${quant} números que você inseriu, o maior é ${maior} e o menor é ${menor}, sendo a soma de todos eles igual a ${soma} e a média dentre eles igual a ${media}.`
    }
}