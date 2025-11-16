# Aula 18: Vamos Contar (Contador com Passo)

## 🎯 Objetivo do Exercício

O objetivo desta aula prática foi aplicar os conceitos de **loops (`for`)** e **condicionais (`if/else`)** em um projeto de DOM interativo.

A aplicação "Vamos Contar" permite ao usuário definir um **Início**, um **Fim** e um **Passo** (incremento) e, em seguida, calcula e exibe a contagem na tela. O projeto é um dos mais complexos até agora, pois exige:

1.  **Validação de Múltiplos Inputs:** Verificar se todos os campos estão preenchidos e se os valores são lógicos (ex: "Passo" não pode ser 0).
2.  **Lógica Bidirecional:** O contador precisa ser inteligente o suficiente para saber se deve fazer uma **contagem crescente** (do menor para o maior) ou uma **contagem decrescente** (do maior para o menor).


## 🚀 Como Executar

1.  Abra o arquivo `index.html` no seu navegador.
2.  Digite um número no campo **Início**.
3.  Digite um número no campo **Fim**.
4.  Digite um número no campo **Passo**.
5.  Clique no botão **"Contar"**.

A `div` de resultado será preenchida com a sequência da contagem. Tente fazer uma contagem crescente (Início: 1, Fim: 10, Passo: 2) e uma decrescente (Início: 20, Fim: 0, Passo: 5).

## 💡 Conceitos Praticados

Este projeto é uma demonstração completa de lógica de programação aplicada ao DOM.

* **`index.html` (Formulário):**
    * Fornece três campos `<input type="number">` (`ini`, `fim`, `passo`) para a coleta de dados.
    * O botão "Contar" aciona a função `contar()`.

* **`script.js` (Lógica Principal):**
    * **Validação de Dados (Guard Clauses):** O script usa múltiplas "cláusulas de guarda" no início da função para parar a execução e alertar o usuário em caso de dados inválidos. Isso é uma excelente prática de programação.
    ```javascript
    // 1. Verifica se os campos estão vazios
    if (numIniTxt === '' || numFimTxt === '' || pss === '') {
        window.alert('Impossível contar! Preencha todos os campos.');
        return; // Pára a função
    }
    // 2. Verifica se o passo é inválido
    else if (numPss <= 0) {
        window.alert('Passo inválido! Insira um número maior que 0.');
        return; // Pára a função
    }
    // 3. Verifica se os números são iguais
    else if (numIni === numFim) {
        window.alert(`Contagem inválida! O valor inicial ${numIni} é igual ao valor final ${numFim}.`);
        return; // Pára a função
    }
    ```
    * **Lógica Condicional (`if/else if`):** O script usa uma grande estrutura `if/else if` para decidir qual *tipo* de loop executar.
    * **Contagem Crescente (`numIni < numFim`):** Se o início for menor que o fim, ele usa um `for` loop que *soma* o passo.
    ```javascript
    // Contagem crescente
    for (numIni; numIni <= numFim - numPss; numIni += numPss) {
        res.innerHTML += ` ${numIni} \u{1F449}`;
    }
    ```
    * **Contagem Decrescente (`numIni > numFim`):** Se o início for maior que o fim, ele usa um `for` loop que *subtrai* o passo.
    ```javascript
    // Contagem decrescente
    for (numIni; numIni >= numFim + numPss; numIni -= numPss) {
        res.innerHTML += ` ${numIni} \u{1F449}`;
    }
    ```
    * **Construção de String (innerHTML):** O resultado é construído dinamicamente usando `res.innerHTML += ...`. Isso anexa cada novo número e emoji à string de resultado dentro do loop.
    * **Caracteres Unicode:** O emoji `\u{1F449}` (👉) é adicionado para um visual mais interessante.
    * **Lógica de Parada do Loop:** A lógica `numIni <= numFim - numPss` é uma forma inteligente de lidar com o último número, que é tratado fora do loop para um acabamento preciso.