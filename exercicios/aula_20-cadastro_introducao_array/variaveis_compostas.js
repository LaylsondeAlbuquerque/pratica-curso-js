/* 
Existem variaveis simples como var e let, que armazenam apenas um valor por vez.
Existem variaveis compostas como arrays e objetos, que armazenam mais de um valor.
O array, ou vertor, é uma variavel composta que armazena varios valores do mesmo tipo, um vetor é composto por elementos. Um elemento é um par que agrupa o espaço da memoria, o valor inserido dentro dele e o indice que identifica o elemento dentro do vetor. O indice é a chave, ou kay, que identifica o elemento dentro do vetor, e começa em 0. Já o valor é o conteúdo, que é o valor que você insere dentro do elemento do vetor.

let num = [5,8,2,9,3]; // vetor com 5 elementos

console.log(num); ======> devolve: [5, 8, 2, 9, 3]
console.log(`num`); ======> devolve: 5, 8, 2, 9, 3

para adicionar algum valor dentro dessa variável, é só digitar:

num[5] = 6

Como o índice começa em 0, a vaga 5 está vazia, ai o js entende isso e preenche com o 6.

No entanto, também se pode fazer dessa forma:

num.push(7)

Outros atributos e métodos:

num.length ======> conta a quantidade de elementos
num.sort() ======> ordena de forma crescente

Para buscar valores lá dentro:

num.indexOf() ======> ele procura o VALOR dentro da variável composta e retorna o número do indice, ou a chave (kay). Caso o valor não exista, ele retorna -1
*/

//var num = [5, 8, 2, 9, 3];



//console.log(num)

/*for (var a = 0;num[a] != undefined;a++) {
    console.log(num[a])
};
ou
for (var a = 0; a < num.length; a++) {
    console.log(num[a])
}
*/

//num[5] = 6

//console.log(num)

//num.push(7)

//console.log(num)

/*ESTRUTURA DO for(    in    )

Essa forma do for só funciona para arrays e objetos

for (let pos in num) {
    console.log(`A posição ${pos} tem o valor ${num[pos]}`)
}
*/

var usuarop = [
    {nome: 'Ana', idade: 20}
]
