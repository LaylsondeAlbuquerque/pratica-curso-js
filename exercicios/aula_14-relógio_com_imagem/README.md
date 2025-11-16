# Aula 14: Hora do Dia (Relógio Dinâmico)

## 🎯 Objetivo do Exercício

O objetivo desta aula prática foi consolidar todo o conhecimento adquirido até agora (Estrutura HTML/CSS/JS, DOM e Condicionais) para criar uma aplicação web interativa: um "Relógio de Hora do Dia".

A página identifica a hora atual do sistema e, com base nisso, altera dinamicamente três elementos:

1.  A **mensagem de saudação** (Bom dia, Boa tarde, Boa noite, Boa madrugada).
2.  A **imagem principal** (sol, pôr do sol, lua, etc.).
3.  A **cor de fundo** de toda a página (`<body>`).


## 🚀 Como Executar

Basta abrir o arquivo `index.html` em qualquer navegador web.

O script é acionado automaticamente assim que a página termina de carregar, graças ao evento `onload` na tag `<body>`. A página já aparecerá com a hora, imagem e cor corretas para o momento atual.

## 💡 Conceitos Praticados

Este projeto integrou diversos conceitos-chave:

* **`index.html` (Estrutura):**
    * **Evento `onload`**: Foi usado o evento `onload` diretamente na tag `<body>` (`<body onload="carregar()">`). Este evento dispara a função `carregar()` *automaticamente* assim que todo o conteúdo da página é carregado.
    * **IDs para Seleção**: Os elementos-alvo (`<div id="msg">` e `<img id="imagem">`) foram nomeados com IDs para serem facilmente selecionados pelo JavaScript.

* **`script.js` (Comportamento):**
    * **Função Principal**: Todo o código foi encapsulado na função `carregar()`, que é chamada pelo `onload`.
    * **Seleção de Múltiplos Elementos**:
        * `document.getElementById("msg")`: Para alterar o texto.
        * `document.getElementById("imagem")`: Para alterar a imagem.
        * `document.body`: Uma forma direta de selecionar a tag `<body>` para alterar seu estilo.
    * **Objeto `new Date()`**: Usado para obter a hora (`.getHours()`) e os minutos (`.getMinutes()`) atuais do sistema.
    * **Lógica Condicional (`if/else if`)**: A estrutura `if` foi usada para criar "faixas" de horário (madrugada, manhã, tarde, noite).
    * **Manipulação Dinâmica de Atributos**: O conceito mais importante foi alterar o atributo `src` da tag `<img>` (ex: `img.src = "imagens/manha.png"`), fazendo o navegador carregar uma nova imagem.
    * **Manipulação Dinâmica de Estilo**: O script alterou o CSS em tempo real ao modificar a propriedade `body.style.background = "..."`.
    * **Template Strings**: A mensagem de saudação foi formatada usando template strings (`` `...${hora}...${minuto}...` ``) para incluir as variáveis de forma limpa.

* **`styles.css` (Apresentação):**
    * **Estilo Padrão (Fallback)**: O CSS define uma cor de fundo padrão (`background-color: #363636;`), que é *imediatamente sobrescrita* pelo JavaScript assim que a página é carregada.
    * **Layout em Cartão (Card)**: A estilização da `<section>` (com `width`, `margin: auto`, `border-radius` e `box-shadow`) foi usada para criar o visual de "cartão" centralizado que destaca o conteúdo.