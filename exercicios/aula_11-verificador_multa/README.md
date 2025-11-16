# Aula 11: Verificador de Multa (DOM) e Introdução ao Node.js

## 🎯 Objetivo da Aula

O objetivo desta aula foi duplo:

1.  **No Browser (Front-end):** Continuar a prática de manipulação do DOM, criando a estrutura HTML e o script inicial para um "Verificador de Multa". O foco foi capturar dados de um `<input>`.
2.  **No Terminal (Back-end/Local):** Introduzir pela primeira vez o **Node.js**, um ambiente que permite executar código JavaScript *fora* do navegador, diretamente no seu computador.

---

## 🚀 Exercício 1: Verificador de Multa (Browser)

Este exercício (`ex008.html`) é focado em ler a entrada do usuário e exibi-la na tela, preparando o terreno para a lógica condicional.

### Como Executar

1.  Abra o arquivo `ex008.html` em qualquer navegador web.
2.  Digite um número no campo "Digite sua velocidade".
3.  Clique no botão "Verificar".
4.  O script irá exibir a velocidade digitada logo abaixo.

### 💡 Conceitos Praticados (no `ex008.html`)

* **Seleção de Elementos (DOM):** Uso do `document.querySelector()` para "agarrar" tanto o elemento de input (`input#txtvel`) quanto a `div` de resposta (`div#res`).
* **Leitura de Valor de Input:** Uso da propriedade `.value` para extrair o texto digitado pelo usuário no campo.
* **Conversão de Tipo:** Uso da função `Number()` para converter o valor do input (que é sempre uma `string`) em um `number`, permitindo cálculos futuros.
* **Atualização de Conteúdo:** Uso de `res.innerHTML` e *Template Strings* (`` `...${vel}...` ``) para exibir a velocidade na tela.

> **Nota:** Este script, como apresentado, apenas *lê* e *exibe* a velocidade. A lógica condicional (`if/else`) para *realmente verificar* se a velocidade resultou em multa é o foco da aula seguinte (Aula 12).

---

## 🚀 Exercício 2: Introdução ao Node.js (Terminal)

O arquivo `test.js` é um exercício separado para introduzir o Node.js. Ele não é feito para ser usado no HTML.


### Como Executar

1.  Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu computador.
2.  Abra o seu terminal (CMD, PowerShell, Bash, etc.).
3.  Navegue (usando `cd`) até a pasta onde este projeto está (ex: `cd .../exercicios/aula_11-verificador_multa`).
4.  Execute o comando:
    ```bash
    node test.js
    ```
5.  Você verá a mensagem "test nodejs exec" impressa diretamente no seu terminal.

### 💡 Conceitos Praticados (no `test.js`)

* **JavaScript fora do Navegador:** O conceito fundamental de que o JavaScript não está preso ao browser e pode ser usado para scripts de terminal, automação e desenvolvimento back-end.
* **Ambiente de Execução (Runtime):** O Node.js atua como o "motor" (o interpretador) que lê e executa o arquivo `.js`.
* **Saída no Terminal:** O `console.log()` agora exibe sua mensagem no terminal, e não no Console de Desenvolvedor (F12) do navegador.