# Aula 10: Eventos DOM

## 🎯 Objetivo da Aula

O objetivo desta aula foi introduzir o conceito de **Eventos DOM**. Após aprender a selecionar elementos (Aula 09), o próximo passo é fazê-los reagir a interações do usuário.

Um "evento" é qualquer ação que ocorre na página, como um clique, passar o mouse por cima de um elemento, ou pressionar uma tecla. O JavaScript pode "ouvir" esses eventos e executar uma função em resposta.


## 🚀 Como Executar

Esta pasta contém dois exercícios separados. Para executar, basta abrir cada arquivo `.html` (`ex006.html` e `ex007.html`) individualmente no seu navegador.

---

## 💡 Conceitos Praticados em Cada Exercício

### 📄 `ex006.html`: Eventos de Mouse e `addEventListener`

Este exercício demonstra como capturar interações do mouse (`clique`, `entrar` e `sair`) e duas maneiras diferentes de fazer isso.

* **Seleção de Elemento**: `document.getElementById('area')` é usado para "agarrar" a `div` interativa.
* **Manipulação de Estilo**: O script altera o CSS do elemento dinamicamente usando a propriedade `elemento.style` (ex: `a.style.background`, `a.style.boxShadow`).
* **Manipulação de Texto**: O texto da `div` é alterado com `a.innerText`.
* **Método 1 (Atributos HTML)**: Os eventos são adicionados diretamente nas tags HTML (ex: `onclick="clicar()"`).
* **Método 2 (JavaScript - Comentado)**: É demonstrada a forma mais moderna e recomendada, usando `a.addEventListener('click', clicar)`. Esta abordagem separa o HTML (estrutura) do JavaScript (comportamento).

### 📄 `ex007.html`: Eventos de Teclado e Leitura de Input

Este exercício foca em capturar dados de um campo `<input>` e em reagir a eventos do teclado, além do clique de um botão.

* **Leitura de Valor**: O script lê o que foi digitado no campo de busca usando a propriedade `descricao.value`.
* **Evento de Clique**: O botão "Buscar" usa `onclick` para chamar a função `fazerBusca()`.
* **Evento de Teclado**: O conceito principal é o `addEventListener("keypress", ...)` adicionado ao campo de `<input>`.
* **Objeto `event`**: A função "callback" do listener recebe um parâmetro (neste caso, `event`) que contém informações sobre a ação.
* **Lógica Condicional**: O script usa `if (event.key === "Enter")` para verificar se a tecla pressionada foi o "Enter" e, em caso afirmativo, executar a mesma função de busca do botão.
* **`innerHTML` vs. `innerText`**: Desta vez, `innerHTML` foi usado para escrever o resultado no parágrafo, o que também funcionaria, mas `innerText` seria mais apropriado por segurança (para evitar injeção de HTML).