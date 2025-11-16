/* 
Próximos estudos:
functions
objetos
modularização
regEx
JSON
AJAX
NodeJS
*/

//OBJETOS

/* 
Para declarar objeto é so usar {} depois de declarar uma variável

let amigo = {nome: 'josé', sexo: 'M', peso: 85.4, engordar(p){}}

para verificar o tipo é só usar typeof

podem guardar functions
*/

let amigo = {nome: 'josé', sexo: 'M', peso: 85.4, engordar(p){
    console.log('Engordou.')
    this.peso += p
}}

amigo.engordar(2)

console.log(`Seu amigo se chama ${amigo.nome} e tem ${amigo.peso}kg`)

