# Aula 22: Analisador de Números (Desafio Final)

## 🎯 Objetivo do Exercício

O objetivo desta aula foi criar o projeto "Analisador de Números", um desafio completo que sintetiza **todos os principais conceitos** do módulo de JavaScript Básico:

1.  **Manipulação do DOM:** Ler valores de inputs, criar elementos, adicionar ao DOM e exibir resultados.
2.  **Eventos:** Usar `addEventListener` para cliques de botão e eventos de teclado.
3.  **Validação de Dados:** Validar a entrada do usuário (intervalo, duplicidade).
4.  **Variáveis Compostas (Arrays):** Armazenar os números digitados em um array para análise.
5.  **Loops (for):** Iterar sobre os elementos do DOM e sobre o array.
6.  **Condicionais (if/else):** Controlar todo o fluxo da aplicação.
7.  **Funções:** Encapsular toda a lógica em funções separadas e reutilizáveis (`adicionar`, `finalizar`, `limpar`, etc.).


## 🚀 Como Executar

1.  Abra o arquivo `index.html` no seu navegador.
2.  Digite um número entre 1 e 100 no campo de entrada.
3.  Clique em **"Adicionar"** (ou pressione **Enter**).
4.  Adicione quantos números desejar.
5.  Clique em **"Finalizar"** para ver a análise estatística dos números adicionados.
6.  Clique em **"Limpar"** para reiniciar a aplicação.

## 💡 Conceitos Praticados

Este é o projeto mais completo até agora, demonstrando uma aplicação de front-end funcional:

### Estrutura do Código
* **Separação Total (HTML/CSS/JS):** O projeto segue o modelo padrão com arquivos separados.
* **`addEventListener`:** O código JavaScript utiliza `addEventListener` para todos os eventos, removendo qualquer lógica (como `onclick=""`) do HTML. Esta é a melhor prática moderna.

### 1. Melhorias de Experiência do Usuário (UX)
O script inclui melhorias que não faziam parte do desafio original, demonstrando um cuidado extra com a usabilidade:
* **Placeholder Dinâmico:** O input de número muda de tamanho e texto (`digitando()` e `saindo()`) se está focado ou vazio.
* **Adicionar com "Enter":** O evento `keydown` é capturado no input para que o usuário possa pressionar "Enter" em vez de clicar no botão "Adicionar".
* **Botão Limpar:** A função `limpar()` usa `window.location.reload()` para reiniciar o app de forma simples.

### 2. Função `adicionar()` (Validação de Entrada)
Esta função contém a lógica de validação:
* **Validação de Intervalo:** Verifica se o número está vazio ou fora do intervalo (1-100).
* **Validação de Duplicidade:** Este é um ponto-chave. O código usa um loop `for` para percorrer `caixa.options` e verificar se o número já existe na lista, impedindo entradas duplicadas.
* **Criação de Elemento no DOM:** Usa a forma correta e performática (`document.createElement('option')` e `caixa.appendChild(intemCriado)`) para adicionar o novo número ao `<select>`.
* **Reset de Foco:** Após adicionar, o script limpa o input (`n.value = ""`) e devolve o foco (`n.focus()`) para ele, permitindo uma digitação rápida de vários números.

### 3. Função `finalizar()` (Análise Estatística)
Esta é a lógica principal do app:
* **Validação (Guarda):** Verifica se a lista está vazia ou se tem apenas um número antes de tentar calcular.
* **Coleta de Dados:** O script percorre a `HTMLCollection` (`caixa.options`) e transfere todos os valores para um array JavaScript (`tudo`).
* **Cálculo de Estatísticas:**
    * `tudo.sort()`: O array é ordenado para facilitar a busca do maior e menor valor.
    * `quant = tudo.length`: Obtém o número total de elementos.
    * `maior = tudo[quant-1]`: Pega o último elemento (o maior, após o sort).
    * `menor = tudo[0]`: Pega o primeiro elemento (o menor, após o sort).
    * **`Array.reduce()`:** Este método avançado é usado para calcular a **soma** total dos elementos do array, convertendo-os para `Number` durante o processo.
        ```javascript
        let soma = tudo.reduce(function(total, valorAtual) {
            return total + Number(valorAtual)
        }, 0)
        ```
    * `media = soma / quant`: Calcula a média aritmética.
* **Exibição no DOM:** O resultado completo é formatado em uma string e exibido no parágrafo `#paragrafo` usando `innerHTML`.