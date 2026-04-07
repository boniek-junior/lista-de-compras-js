const input = document.getElementById('input-item')
const button = document.getElementById('btn-adicionar')
const list = document.querySelector('ul')
   
//Remover Item da Lista
list.addEventListener('click', (event) => {
    const botaoRemover = event.target.closest('.btn-remover')

    if (botaoRemover) {
        const item = botaoRemover.closest('li')
        item.remove()

        alert("Item removido com sucesso ");
    }
})
//Função para Adicionar Item à Lista
function adicionarItem() {
    const valorInput = input.value.trim()
    if (valorInput === '') {
        alert('Digite um item!')
        return
    }
    const li = document.createElement('li')
    li.classList.add('item')
    li.innerHTML = `
        <label class="item-label">
            <input type="checkbox" class="item-checkbox" />
            <span class="item-check-circle"></span>
            <span class="item-texto">${valorInput}</span>
        </label>

        <button class="btn-remover" aria-label="Remover item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
        </button>
    `
    list.appendChild(li)
    input.value = ''
}
//Adicionar Item à Lista

button.addEventListener('click', adicionarItem)

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault()
        adicionarItem()
    }
})