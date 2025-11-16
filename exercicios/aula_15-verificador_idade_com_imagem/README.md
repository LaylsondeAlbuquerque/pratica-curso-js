# Aula 15: Verificador de Idade com Imagem Dinâmica

## 🎯 Objetivo do Exercício

O objetivo deste exercício prático foi criar um "Verificador de Idade" interativo. Este projeto é mais complexo que os anteriores, pois exige:

1.  **Múltiplos Inputs:** Ler dados de um campo de texto (`ano`) e de botões de rádio (`sexo`).
2.  **Validação de Dados:** Verificar se o ano digitado é válido antes de prosseguir.
3.  **Lógica Aninhada:** Aplicar uma lógica condicional para o sexo e, *dentro* dela, outra lógica condicional para as faixas de idade.
4.  **Criação Dinâmica de Elementos:** Em vez de *modificar* um `<img>` existente (como na Aula 14), este projeto cria um elemento `<img>` do zero e o adiciona à página.


## 🚀 Como Executar

1.  Abra o arquivo `index.html` no seu navegador.
2.  Preencha o **Ano de Nascimento** (ex: 2000).
3.  Selecione o **Sexo** (Masculino ou Feminino).
4.  Clique no botão **"Verificar"**.
5.  O script irá calcular a idade, exibir um texto de resultado e mostrar a imagem correspondente.

## 💡 Conceitos Praticados

Este projeto é uma demonstração fantástica de como o JavaScript pode manipular o DOM de forma avançada.

* **`index.html` (Formulário):**
    * **Inputs de Formulário:**
        * `<input type="number">`: Para o ano. Os atributos `min` e `max` são usados como uma primeira camada de validação do navegador.
        * `<input type="radio">`: Para o sexo.
    * **Agrupamento de Rádios:** O uso do mesmo `name="radsex"` nos dois botões de rádio garante que apenas uma opção possa ser selecionada por vez.
    * **Trigger de Função:** O `onclick="verificar()"` no botão inicia a lógica do script.

* **`script.js` (Lógica Principal):**
    * **Validação de Dados (Guarda):** O script primeiro verifica se os dados são válidos. A estrutura `if (numano < 1909 || numano > ano)` atua como um "guarda" (Guard Clause) que para a execução e alerta o usuário em caso de erro.
        * `window.location.reload()`: Uma forma simples de forçar o usuário a recomeçar após um erro.
    * **Objeto `Date()`**: O `new Date().getFullYear()` é usado para pegar o ano *atual* do sistema, tornando o cálculo de idade sempre preciso.
    * **Leitura de Radio Buttons:** Este é um conceito-chave.
        * `document.getElementsByName('radsex')`: Retorna uma *lista* (NodeList) de todos os inputs com esse nome.
        * `redsex[0].checked`: Verifica se o *primeiro* item da lista (Masculino) está marcado.
        * `redsex[1].checked`: Verifica se o *segundo* item (Feminino) está marcado.
    * **Lógica Condicional Aninhada:** O código usa uma estrutura `if` (para gênero) que contém *outra* cadeia de `if/else if/else` (para idade) dentro dela.
    * **Criação Dinâmica de Elementos (DOM):** Este é o conceito mais avançado da aula:
        1.  `document.createElement('img')`: Cria um novo elemento `<img>` na memória do navegador. Ele ainda não existe na página.
        2.  `img.setAttribute('id', 'foto')`: Define o atributo `id` do novo elemento.
        3.  `img.setAttribute('src', '...')`: Define o caminho da imagem com base na lógica condicional.
    * **Anexação de Elementos ao DOM:**
        1.  `res.innerHTML = ...`: O texto de resultado é definido.
        2.  `res.appendChild(img)`: Este comando "anexa" o elemento `<img>` (que estava na memória) como um *filho* da `div#res`, fazendo-o finalmente aparecer na tela.