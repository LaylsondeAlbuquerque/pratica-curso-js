/* Uma função é executada assim que é chamada ou em decorrência de algum evento, podendo receber parâmetros e retornando resultados. Assim, ela pode ter os seguintes elementos: chamada, parâmetro, ação e retorno. 



function parimp(n) {
    if (n%2==0) {
        return 'par'
    } else {
        return 'impar'
    }
}

let res = parimp(372)

console.log(res)

função dentro de uma variável:

let v = function(x) {
    return x*2
}

console.log(v(5))

função fatorial:

function fatorial(n) {
    let fat = 1
    for(let = n; c > 1; c--) {
        fat *= c
    }
    return fat
}

console.log(fatorial(5))

De maneira recursiva - quando uma função chama ela mesma

function fatorial(n) {
    if (n == 1) {
        return 1
    }  else {
        return n * fatorial(n-1)  
    }
}

*/