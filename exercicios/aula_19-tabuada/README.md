# Aula 19: Tabuada de Multiplicação

## 🎯 Objetivo do Exercício

O objetivo desta aula prática foi aplicar os loops (`while`) para um propósito prático: **gerar dinamicamente o conteúdo** de um elemento HTML.

O projeto "Tabuada" consiste em:
1.  Ler um número de um `<input>`.
2.  Usar um loop `while` para calcular a tabuada desse número (de 1 a 10).
3.  **Povoar** um elemento `<select>` (lista) com os resultados, criando `<option>` dinamicamente.
4.  Usar o evento `onchange` para exibir o resultado selecionado.



[Image of a multiplication table concept]


## 🚀 Como Executar

1.  Abra o arquivo `index.html` no seu navegador.
2.  Digite um número no campo (ex: 7).
3.  Clique no botão **"Gerar Tabuada"**.
4.  A lista abaixo será preenchida com a tabuada (7 x 1 = 7, 7 x 2 = 14, ...).
5.  Clique em qualquer item da lista (ex: "7 x 3 = 21").
6.  O valor do resultado (21) aparecerá no quadrado verde ao lado.

## 💡 Conceitos Praticados

Este projeto introduz conceitos avançados e muito importantes de manipulação do DOM.

* **`index.html` (Formulário):**
    * **Elemento `<select>`**: Usado para criar uma lista de opções. O atributo `size="11"` o transforma de um dropdown comum para uma caixa de listagem visível.
    * **Evento `onchange`**: O atributo `onchange="mostrar()"` foi adicionado ao `<select>`. Este evento é disparado *automaticamente* toda vez que o usuário clica e altera a opção selecionada.

* **`script.js` (Lógica Principal):**

    ### 1. Função `gerar()` (Povoando o `<select>`)
    * **Validação (Guarda):** Verifica se o campo de número está vazio (`numtxt === ""`) e pára a execução, se necessário.
    * **Loop `while`:** A lógica principal usa um `while (n <= 10)` para repetir 10 vezes.
    * **DOM vs. `innerHTML` (Conceito Chave):** O script demonstra duas formas de adicionar elementos à página:
        * **Método 1 (Usado no código): `innerHTML += ...`**
            ```javascript
            seletor.innerHTML += `<option value="${cal}">${num} x ${n} = ${cal}</option>`;
            ```
            **Pró:** Fácil e rápido de escrever.
            **Contra:** É menos performático em loops longos. O navegador precisa re-analisar (re-parse) todo o HTML da `div` a *cada* repetição, o que pode ser lento.

        * **Método 2 (Comentado - Recomendado): `createElement`**
            ```javascript
            /* while (n <= 10) {
                let item = document.createElement("option"); // 1. Cria o <option> na memória
                item.text = `${num} x ${n} = ${num*n}`;     // 2. Define o texto visível
                item.value = `${num * n}`;                 // 3. Define o valor (value)
                seletor.appendChild(item);                 // 4. Anexa o <option> ao <select>
                n++;
            }
            */
            ```
            Este método é considerado uma **prática melhor** e mais profissional, pois manipula os objetos do DOM diretamente, sendo mais eficiente e seguro.

    ### 2. Função `mostrar()` (Lendo o `<select>`)
    * **Leitura de Valor**: A linha `var numsel = seletor.value;` é o ponto principal. Ela não pega o *texto* da option (ex: "7 x 3 = 21"), mas sim o valor do atributo `value` (ex: `value="21"`).
    * **Feedback Visual**: O script altera o `innerHTML` e o `backgroundColor` do parágrafo `#mostrador` para exibir o valor selecionado e dar um feedback visual ao usuário.