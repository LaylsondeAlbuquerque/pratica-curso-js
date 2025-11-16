#  Aula 21 — Funções em JavaScript

Esta aula introduz e aprofunda o conceito de **funções**, um dos blocos fundamentais da programação.  
Funções permitem **organizar**, **reutilizar** e **modularizar** código, além de receber valores (parâmetros) e retornar resultados.

---

## 🎯 O que você aprende nesta aula?

Você vai entender os quatro elementos essenciais de uma função:

1. **Chamada** — quando a função é executada.  
2. **Parâmetro** — dados que a função recebe.  
3. **Ação** — o que ela faz internamente (sua lógica).  
4. **Retorno** — o valor devolvido pela função.

Além disso, a aula apresenta:

- **Funções armazenadas em variáveis** (Function Expressions)  
- **Funções com loops**  
- **Funções recursivas** (que chamam a si mesmas)

---

## 🚀 Como executar os exemplos

1. Certifique-se de ter o **Node.js** instalado.  
2. Abra o terminal.  
3. Acesse a pasta da aula:  

```bash
cd aula_21-funcoes
```

4. Execute o arquivo:

```bash
node funcoes.js
```

> **Nota:** vários trechos do arquivo estão comentados (`/* ... */`).  
Descomente o bloco que deseja testar.

---

## 📘 Conteúdo do arquivo `funcoes.js`

A seguir, um resumo do conteúdo estudado na aula:

---

### 🔹 1. Função Básica — `parimp()`

Verifica se um número é **par** ou **ímpar**.

```js
function parimp(n) {
    if (n % 2 == 0) {
        return 'par'
    } else {
        return 'impar'
    }
}

let res = parimp(372)
console.log(res)
```

---

### 🔹 2. Função dentro de uma variável (Function Expression)

Função **anônima** atribuída a uma variável.

```js
let v = function(x) {
    return x * 2
}

console.log(v(5))
```

---

### 🔹 3. Função Fatorial com `for`

Exemplo com lógica de repetição (loop):

```js
function fatorial(n) {
    let fat = 1
    for(let c = n; c > 1; c--) {
        fat *= c
    }
    return fat
}

console.log(fatorial(5))
```

---

### 🔹 4. Fatorial com Recursividade

A função chama a si mesma até atingir o **caso base**:

```js
function fatorial(n) {
    if (n == 1) {
        return 1
    } else {
        return n * fatorial(n - 1)
    }
}
```

---

## 📎 Conclusão

Esta aula é essencial para entender como funções organizam e tornam o código mais reutilizável.  
Ela também abre portas para conceitos mais avançados como funções de ordem superior, callbacks e programação funcional.
