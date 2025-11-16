# Aula 12: Estruturas Condicionais (if/else e switch)

## 🎯 Objetivo da Aula

O objetivo desta aula foi aprender a controlar o fluxo de um programa, permitindo que ele tome decisões e execute blocos de código diferentes com base em condições.

Foram estudadas as duas principais estruturas condicionais do JavaScript:

1.  **`if / else if / else`**: Usada para testar uma série de condições.
2.  **`switch`**: Usada para comparar um valor único contra uma lista de casos possíveis.

Os exercícios foram divididos em dois ambientes: **Node.js** (para lógica pura) e **Browser** (para interação com o DOM).


---

## 🚀 Exercícios 1: Lógica no Node.js (Terminal)

Estes arquivos (`.js`) são feitos para serem executados com o Node.js.

### Como Executar

1.  Abra seu terminal (CMD, PowerShell, Bash, etc.).
2.  Navegue (com `cd`) até a pasta `exercicios/aula_12-if_e_switch/`.
3.  Execute cada script individualmente:
    ```bash
    node ex011_if.js
    node ex012_if_else.js
    node ex013_switch.js
    ```

### 💡 Conceitos Praticados nos Scripts

#### 📄 `ex011_if.js`: Lógica de Votação
* **Conceito**: Demonstra a estrutura `if / else if` para criar faixas de condição.
* **Lógica**: Verifica a idade para determinar a situação de voto (Não vota, Opcional, Obrigatório).
* **Operadores**: Usa operadores de comparação (`<`, `>=`) e lógicos (`||` - "ou").

#### 📄 `ex012_if_else.js`: Saudação por Hora
* **Conceito**: Demonstra a estrutura `if / else if / else` e o uso de objetos nativos do JS.
* **Funções Nativas**:
    * `new Date()`: Cria um objeto que representa a data e hora atuais.
    * `.getHours()`: Obtém a hora (0-23) do objeto Date.
* **Lógica**: Exibe "Bom dia", "Boa tarde", etc., com base na hora atual.

#### 📄 `ex013_switch.js`: Dia da Semana
* **Conceito**: Demonstra a estrutura `switch` como uma alternativa mais limpa ao `if` para múltiplos valores exatos.
* **Funções Nativas**:
    * `new Date()`: Pega a data atual.
    * `.getDay()`: Obtém o dia da semana (0 = Domingo, 1 = Segunda, ...).
* **Lógica**: Usa o número do dia (0-6) para exibir o nome do dia correspondente.
* **Palavras-chave**: `case` (para definir o valor a ser comparado), `break` (para *impedir* que o código "caia" no próximo caso) e `default` (para casos que não correspondem a nenhum `case`).

---

## 🚀 Exercício 2: Sistema de Login no Browser (DOM)

Estes arquivos (`.html`) criam um sistema de login simples que aplica as mesmas estruturas condicionais para interagir com o usuário.

### Como Executar

1.  Abra o arquivo `ex009_login.html` no seu navegador.
2.  Tente fazer login com uma das seguintes credenciais:
    * `usuário: adm`, `senha: 1234`
    * `usuário: user1`, `senha: 12345`
    * `usuário: user2`, `senha: 123456`
3.  Um login bem-sucedido o redirecionará para a página `ex010.html`. Um login falho exibirá um alerta.

### 💡 Conceitos Praticados no Login

* **`ex009_login.html` (Página de Login):**
    * **Captura de Dados**: Lê os valores dos inputs de usuário e senha (`.value`).
    * **`switch` aninhado com `if`**: O código usa `switch (username)` para verificar o usuário. *Dentro* de cada `case`, ele usa um `if (password == ...)` para verificar a senha. Esta é uma ótima demonstração de como aninhar estruturas.
    * **Redirecionamento**: Em caso de sucesso, usa `window.location.href` para navegar para a próxima página.
    * **Feedback ao Usuário**: Usa `alert()` para informar sobre senhas incorretas ou usuários não encontrados (`default`).
* **`ex010.html` (Página de Destino):**
    * Serve apenas como a página de "sucesso" para onde o usuário é redirecionado, confirmando que o login funcionou.