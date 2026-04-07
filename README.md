<h1 align="center">
  📝 Dynamic To-Do List
</h1>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <strong>Uma aplicação web leve, rápida e responsiva para gerenciamento de tarefas, construída totalmente com Vanilla JavaScript.</strong>
</p>

<br>

## 💡 Sobre o Projeto

Este projeto é uma Lista de Tarefas (To-Do List) desenvolvida para aplicar e demonstrar conceitos fundamentais e avançados de manipulação do DOM com **JavaScript puro (Vanilla JS)**. Sem o uso de frameworks ou bibliotecas externas, o projeto foca em performance, código limpo e boas práticas de engenharia de front-end.

> **Status:** Concluído e Funcional ✔️

---

## ✨ Principais Funcionalidades

- **Criação de Tarefas:** Adicione itens rapidamente via clique no botão ou pressionando a tecla `Enter`.
- **Prevenção de Erros:** Sistema de validação integrado que bloqueia a adição de tarefas vazias ou compostas apenas por espaços (`trim()`).
- **Exclusão Dinâmica:** Remova tarefas concluídas com um clique, com feedback visual em tempo real (Alertas).
- **Interface Intuitiva:** Estrutura pronta para marcação de itens concluídos via checkbox customizado (SVG).

---

## 🧠 Aprendizados e Arquitetura Técnica

O grande diferencial deste repositório é a aplicação de padrões de desenvolvimento eficientes:

1. **Event Delegation (Delegação de Eventos):** Em vez de sobrecarregar a memória do navegador atrelando um "escutador" de eventos para cada botão de excluir criado, foi utilizado um único `EventListener` no elemento pai (`<ul>`). Isso garante máxima performance, mesmo que a lista tenha milhares de itens.
2. **Manipulação de DOM Segura:** Uso inteligente de `document.createElement` e `Template Literals` para injetar HTML dinamicamente de forma limpa e manutenível.
3. **Prevenção de Comportamento Padrão:** Controle absoluto sobre formulários e inputs utilizando `event.preventDefault()`.

---

## 🚀 Como Executar o Projeto

Como o projeto é feito com tecnologias web padrão, não é necessária nenhuma instalação complexa de pacotes.

### Pré-requisitos
Um navegador web moderno (Google Chrome, Firefox, Edge, Safari, etc).

### Passo a passo

1. Faça o clone deste repositório:
```bash
git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)
Navegue até o diretório do projeto:

Bash
cd NOME_DO_REPOSITORIO
Abra o arquivo index.html diretamente no seu navegador ou utilize a extensão Live Server no VS Code para visualizar com Hot Reload.

Como construí minha Lista de Compras com Vanilla JS (e os conceitos por trás do código)
Fala, pessoal! Hoje quero compartilhar os detalhes de um projeto que desenvolvi: um aplicativo de Lista de Compras utilizando apenas HTML, CSS e JavaScript puro (Vanilla JS).

Meu objetivo com esse código foi criar algo direto e prático para o dia a dia (afinal, quem nunca esqueceu o que ia comprar no mercado?), focando em boas práticas de manipulação do DOM e contornando armadilhas comuns de performance. Vou quebrar o meu código em partes e explicar exatamente o que está acontecendo nos bastidores.

1. Mapeando o Terreno: Capturando o DOM
Antes de qualquer lógica funcionar, eu precisava conectar o meu JavaScript aos elementos que já existiam no meu HTML. Fiz isso logo nas primeiras linhas:

JavaScript
const input = document.getElementById('input-item')
const button = document.getElementById('btn-adicionar')
const list = document.querySelector('ul')
O que eu fiz aqui:

Salvei na constante input a referência do campo de texto onde o usuário vai digitar o nome do produto (ex: "Café", "Arroz").

Salvei na constante button o botão "Adicionar".

E o mais importante: usei o querySelector('ul') para pegar a lista não ordenada que vai servir de "carrinho virtual" para todas as nossas compras. Sem frameworks, essa é a forma mais direta de dizer ao JS: "olhe para estes elementos".

2. A Mágica do Event Delegation (Removendo Produtos)
Aqui está a parte que eu considero a grande sacada do projeto. Quando criamos itens dinamicamente (conforme o usuário vai lembrando do que precisa comprar), adicionar um evento de clique para cada botão de excluir que nasce é um problema. Gasta mais memória e pode gerar bugs. A minha solução? Event Delegation.

JavaScript
list.addEventListener('click', (event) => {
    const botaoRemover = event.target.closest('.btn-remover')

    if (botaoRemover) {
        const item = botaoRemover.closest('li')
        item.remove()
        alert("Item removido com sucesso ");
    }
})
Como eu pensei:
Em vez de colocar um "escutador" (addEventListener) em cada botão de lixeira individualmente, eu coloquei um único escutador na lista inteira (ul).
Quando ocorre um clique em qualquer lugar da lista, eu verifico:

event.target.closest('.btn-remover'): Esse clique foi em cima de um botão com a classe de remover (ou no ícone SVG dentro dele)?

Se a resposta for sim (if (botaoRemover)), eu procuro o elemento pai desse botão, que é a tag <li> (o produto na lista), usando novamente o .closest('li').

Com o produto em mãos, chamo o método .remove() para apagá-lo da tela (caso a pessoa desista de comprar) e exibo um alerta de sucesso. Limpo, rápido e muito performático!

3. A Lógica de Adicionar Compras
O coração do script é a função adicionarItem(). Ela é responsável por pegar o texto do usuário e transformar em código HTML visual na tela.

JavaScript
function adicionarItem() {
    const valorInput = input.value.trim()
    
    if (valorInput === '') {
        alert('Digite um item!')
        return
    }
    // ... continuação ...
Validação de Entrada:
A primeira coisa que faço é pegar o valor do input, mas aplico o método .trim(). Isso é crucial! Ele remove os espaços em branco no começo e no final da palavra. Assim, se o usuário tentar adicionar um produto à lista só apertando a barra de espaço, o if (valorInput === '') vai pegar a malandragem, dar um alerta pedindo para digitar um item real e usar o return para cancelar a função ali mesmo.

Construindo o HTML Dinâmico:

JavaScript
    const li = document.createElement('li')
    li.classList.add('item')
    li.innerHTML = `
        <label class="item-label">
            <input type="checkbox" class="item-checkbox" />
            <span class="item-check-circle"></span>
            <span class="item-texto">${valorInput}</span>
        </label>
        <button class="btn-remover" aria-label="Remover item">
            </button>
    `
    list.appendChild(li)
    input.value = ''
}
Passo a passo da construção:

Eu crio uma tag vazia na memória usando document.createElement('li') e adiciono a classe CSS .item a ela para garantir o visual correto.

Uso innerHTML combinado com Template Literals (as crases `). Isso me permite desenhar a estrutura HTML do produto (com checkbox para marcar quando for colocado no carrinho real e o botão de remover) e injetar facilmente a variável ${valorInput} bem no meio do código.

Com o produto montado na memória, eu uso o list.appendChild(li) para literalmente "pendurar" essa nova compra dentro da nossa <ul> lá no HTML.

Por fim, limpo o input (input.value = '') para o usuário não precisar apagar o texto na mão antes de digitar o próximo produto da lista.

4. Definindo os Gatilhos (Quando as coisas acontecem)
Com as funções prontas, eu só precisava definir os momentos exatos em que a função de adicionar deveria rodar. Criei dois caminhos para a melhor experiência do usuário:

JavaScript
// Gatilho 1: Clique no botão
button.addEventListener('click', adicionarItem)

// Gatilho 2: Pressionar a tecla Enter
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault()
        adicionarItem()
    }
})
Se a pessoa clicar no botão de adicionar com o mouse, a função adicionarItem é acionada.

Se ela estiver digitando "Leite" e apertar a tecla "Enter", o evento keydown intercepta isso. Eu uso event.preventDefault() para impedir que a página recarregue (o comportamento padrão de formulários ao apertar Enter) e chamo a mesma função adicionarItem().

👨‍💻 Autor
Criado e desenvolvido por [Boniek Araujo].
