# Aula 09: Introdução ao DOM

## 🎯 Objetivo do Exercício

O objetivo deste exercício foi introduzir o **DOM (Document Object Model)**. O script demonstra como "conversar" com a página HTML, permitindo que o JavaScript selecione e manipule elementos específicos.



## 🚀 Como Executar

Basta abrir o arquivo `ex005.html` em qualquer navegador web.

Ao carregar a página, você notará que os textos dos dois parágrafos (`<p>`) são alterados *imediatamente* pelo script, substituindo o conteúdo original que estava no HTML.

## 💡 Conceitos Praticados

Neste exercício, os seguintes conceitos fundamentais do DOM foram aplicados:

* **DOM (Document Object Model):** O entendimento de que o navegador cria um "mapa" ou "árvore" de objetos para cada elemento da página (tags, atributos, texto, etc.).
* **Seleção de Elementos:** Foi usado o método `document.querySelector()` para "encontrar" e "agarrar" elementos da página.
* **Seletores CSS no JS:** O `querySelector` utiliza a sintaxe de seletores do CSS para encontrar os elementos:
    * **Seleção por ID**: `document.querySelector('p#test2')` (seleciona a tag `<p>` que tem o `id="test2"`).
    * **Seleção por Classe**: `document.querySelector('p.test')` (seleciona a tag `<p>` que tem a `class="test"`).
* **Manipulação de Conteúdo:** Foi usada a propriedade `elemento.innerHTML` para *substituir* o conteúdo de um elemento selecionado.
* **Interpretação de HTML:** A propriedade `innerHTML` foi usada para adicionar não apenas texto, mas também uma nova tag HTML (`<strong>mundo</strong>`), demonstrando que ela processa o HTML (diferente de `innerText`).