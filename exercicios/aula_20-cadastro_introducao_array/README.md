# Aula 20: Introdução a Variáveis Compostas (Arrays)

## 🎯 Objetivo da Aula

O objetivo desta aula foi introduzir o conceito de **Variáveis Compostas**, especificamente **Arrays** (ou Vetores).

Diferente de uma variável simples (ex: `var x = 10`) que armazena apenas um valor, um Array é uma variável que pode armazenar **vários valores** em um único espaço, organizados por um **índice** (ou "chave").

A aula foi dividida em duas partes:
1.  **`variaveis_compostas.js`**: Um arquivo de lógica pura (para Node.js) que explica os conceitos e métodos de um Array.
2.  **`ex_pagecad/`**: Um projeto prático de login (para Browser) criado para aplicar o conceito, usando um *Array de Objetos* para armazenar dados de usuários.


---

## 🚀 Exercício 1: A Teoria (Node.js)

O arquivo `variaveis_compostas.js` é o "caderno" da aula, explicando os fundamentos dos Arrays.

### Como Executar

Este script é focado em lógica pura e deve ser executado com o **Node.js**.

1.  Abra seu terminal (CMD, PowerShell, Bash, etc.).
2.  Navegue (com `cd`) até a pasta `exercicios/aula_20-cadastro_introducao_array/`.
3.  Execute o script com o comando:
    ```bash
    node variaveis_compostas.js
    ```
4.  **Nota:** Como a maior parte do arquivo está comentada, você deve descomentar os blocos que deseja testar.

### 💡 Conceitos Praticados

O script explora os seguintes métodos e propriedades essenciais dos Arrays:

* **Declaração:** `let num = [5, 8, 2, 9, 3];`
* **Adicionar Elementos:**
    * `num[5] = 6`: Adiciona um valor em um índice específico.
    * `num.push(7)`: Adiciona um valor no **final** do array (método preferido).
* **Propriedades e Métodos:**
    * `num.length`: Retorna a **quantidade** de elementos (ex: `5`).
    * `num.sort()`: **Reorganiza** os elementos em ordem crescente.
    * `num.indexOf(9)`: **Busca** o valor `9` dentro do array e retorna seu **índice** (chave). Se o valor não for encontrado, ele retorna `-1`.
* **Iteração (Loops):**
    * **Loop `for` tradicional:**
        ```javascript
        for (var a = 0; a < num.length; a++) {
            console.log(num[a]);
        }
        ```
    * **Loop `for...in` (Otimizado):** Uma sintaxe mais simples, própria para Arrays e Objetos.
        ```javascript
        for (let pos in num) {
            console.log(`A posição ${pos} tem o valor ${num[pos]}`);
        }
        ```

---

## 🚀 Exercício 2: O Desafio (Browser - PageCad)

Este é um projeto prático de página de login feito para aplicar o conceito de Arrays, mas de uma forma mais avançada: um **Array de Objetos**.

### Como Executar

1.  Navegue até a subpasta `ex_pagecad/`.
2.  Abra o arquivo `cadastro.html` no seu navegador.
3.  Tente fazer o login com as credenciais corretas.

### 💡 Conceitos Praticados no Desafio

* **Array de Objetos:** O conceito mais importante da aula é demonstrado aqui. Em vez de armazenar apenas números (ex: `[5, 8, 3]`), o Array armazena *Objetos* complexos, criando uma estrutura de "banco de dados" simples.
    ```javascript
    var users = [
        {nome: "Fulaninho de tal", email: "elmaildd@gmail.com", senha: "1234"}
    ];
    ```
* **Acessando Dados:** O script pratica como "mergulhar" na estrutura de dados:
    1.  `users[0]` seleciona o **primeiro objeto** (índice 0) do Array.
    2.  `users[0].email` seleciona a propriedade "email" *dentro* desse primeiro objeto.
* **Lógica de Validação:** O script usa um `if` simples para comparar os valores dos inputs (`ie`, `is`) com os valores armazenados no Array (`ue`, `us`) e dar um `alert` de sucesso ou falha.
    ```javascript
    if (ie == ue && is == us) {
        window.alert('ok');
    } else {
        window.alert('Email ou senha incorretos...');
    }
    ```