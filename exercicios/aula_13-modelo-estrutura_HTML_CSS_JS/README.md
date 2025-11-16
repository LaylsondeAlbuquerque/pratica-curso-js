# Aula 13: Modelo de Estrutura (HTML, CSS, JS)

## 🎯 Objetivo da Aula

O objetivo desta aula foi estabelecer um **modelo (boilerplate)** profissional para os próximos projetos. O foco principal é o princípio da **Separação de Preocupações (Separation of Concerns)**.

Em vez de escrever todo o código (HTML, CSS e JS) em um único arquivo, esta estrutura organiza o projeto em três arquivos distintos, cada um com sua responsabilidade:


* **`index.html` (A Estrutura):** Define quais elementos existem na página (títulos, parágrafos, seções, etc.).
* **`styles.css` (A Apresentação):** Define como esses elementos se parecem (cores, fontes, tamanhos, posicionamento).
* **`script.js` (O Comportamento):** Define como a página reage a interações (cliques de botão, lógica, etc.).

## 🚀 Como Executar

Este projeto não é um exercício funcional em si, mas sim um **template inicial**. Ao abrir o `index.html` no navegador, você verá uma página estilizada com a estrutura básica.

Este modelo serve como ponto de partida para os exercícios futuros (Aula 14, 15, 17, etc.), que irão "preencher" a lógica no arquivo `script.js` (que está intencionalmente vazio por enquanto).

## 💡 Conceitos Praticados

### 📄 `index.html` (Estrutura)
* **HTML Semântico:** Uso de tags como `<header>`, `<section>` e `<footer>` para dar significado à estrutura da página.
* **Linkagem de CSS Externo:** Uso da tag `<link>` dentro do `<head>` para carregar o arquivo de estilos.
    ```html
    <head>
        <link rel="stylesheet" href="styles.css">
    </head>
    ```
* **Linkagem de JS Externo:** Uso da tag `<script>` no final do `<body>` para carregar o arquivo de comportamento.
    ```html
    <body>
        <script src="script.js"></script>
    </body>
    ```
    > **Por que no final do `<body>`?** Isso é uma boa prática. Garante que todo o HTML da página (o DOM) seja carregado *antes* que o script tente encontrar ou manipular qualquer elemento, evitando erros.

### 📄 `styles.css` (Apresentação)
* **Estilização Externa:** O CSS está em seu próprio arquivo, tornando o `index.html` mais limpo e permitindo que os estilos sejam reutilizados.
* **Layout Básico:**
    * `margin: auto;`: Centraliza o elemento `<section>` na página.
    * `border-radius: 10px;`: Arredonda as bordas da seção.
    * `box-shadow: ...;`: Adiciona uma sombra sutil para criar um efeito de "cartão" (card).

### 📄 `script.js` (Comportamento)
* **Arquivo Vazio:** Este arquivo está intencionalmente vazio, pronto para receber a lógica de JavaScript específica dos próximos exercícios.