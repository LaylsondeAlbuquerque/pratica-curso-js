# Aula 06: Scripts no HTML, Variáveis, Tipos e Condicionais (if/else)

## 🎯 Objetivo da Aula

O objetivo desta aula foi progredir dos comandos básicos (vistos na aula 4) para a manipulação de dados. Isso incluiu:
1.  Armazenar dados de entrada em variáveis.
2.  Entender a importância da conversão de tipos (Type Casting).
3.  Introduzir a lógica condicional com `if`/`else` para criar fluxos diferentes na aplicação.

## 🚀 Como Executar

Esta pasta contém três exercícios separados que demonstram uma progressão. Para executar, basta abrir cada arquivo `.html` (`ex002.html`, `ex003.html`, `ex004.html`) individualmente no seu navegador.

---

## 💡 Conceitos Praticados em Cada Exercício

### 📄 `ex002.html`: Coletando e Exibindo Dados

Este exercício foca em armazenar a entrada do usuário em uma variável e usá-la para criar uma saída dinâmica.

* **`window.prompt()`**: Usado para capturar um dado (o nome).
* **Declaração de Variável**: Uso de `var nome = ...` para guardar o valor retornado.
* **Concatenação de Strings**: O operador `+` é usado para juntar o texto 'Olá, ' com a variável `nome` dentro do `window.alert()`.

### 📄 `ex003.html`: Conversão de Tipos e Template Strings

Este exercício demonstra um pilar do JavaScript: a conversão de tipos. O `prompt` sempre retorna *strings*, então é preciso convertê-las para *numbers* antes de somar.

* **Problema de Tipo**: Se apenas somássemos `n1 + n2`, o resultado seria uma concatenação (ex: "5" + "2" = "52").
* **Conversão Explícita**: Uso da função `Number()` (ex: `Number(n1)`) para converter as strings em números.
* **Template Strings**: Foi utilizada uma forma mais moderna de formatar a string de saída com `` `...${soma}` `` (template literals), que é mais legível que a concatenação manual.

### 📄 `ex004.html`: Lógica Condicional e Validação de Dados

Este é o exercício mais avançado da aula, introduzindo a tomada de decisões no código e validação de dados usando `if`/`else` e Expressões Regulares (RegEx).

* **`window.confirm()`**: Retorna um valor booleano (`true` ou `false`), que é perfeito para iniciar uma condição `if`.
* **Estrutura `if`/`else`**: Controla o fluxo da aplicação. Se o usuário confirmar, o script pede o CPF; se não (`else`), ele exibe alertas e redireciona.
* **Redirecionamento**: Uso de `window.location.href` para enviar o usuário para outra página (Google).
* **Manipulação de String (RegEx)**:
    * `cpf.replace(/\D/g, '')`: Remove todos os caracteres que *não são* dígitos do CPF.
    * `ncpf.replace(/(\d{3})(\d{3})...)`: Formata o CPF limpo, adicionando `.` e `-`.
* **Validação de Dados**:
    * `ncpf.length !== 11`: Verifica se o CPF limpo tem exatamente 11 dígitos.
    * `/^(\d)\1{10}$/.test(ncpf)`: Uma RegEx que verifica se todos os 11 dígitos são idênticos (um caso de CPF inválido).
* **`document.write()`**: Escreve o resultado (o CPF formatado) diretamente no corpo da página HTML.