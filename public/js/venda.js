const API_BASE = 'http://localhost:3000/api';
const vendedorId = localStorage.getItem('id_cliente');
if (!vendedorId) window.location.href = 'login.html';

const produtoSelect = document.getElementById('produto');
const quantidadeInput = document.getElementById('quantidade');
const valorTotalInput = document.getElementById('valor_total');
const dataVendaInput = document.getElementById('data_venda');
const vendaForm = document.getElementById('id_venda');

async function carregarProdutos() {
    const res = await fetch(`${API_BASE}/produtos`);
    const produtos = await res.json();

    produtos.forEach((p) => {
        const option = document.createElement('option');
        option.value = p.id;
        option.textContent = `${p.nome} - R$ ${p.preco}`;
        produtoSelect.appendChild(option);
    });
}

function atualizarValorTotal() {
    const preco = parseFloat(produtoSelect.selectedOptions[0]?.dataset?.preco || 0);
    const qtd = parseInt(quantidadeInput.value || 0);
    valorTotalInput.value = (preco * qtd).toFixed(2);
}

vandaForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id_produto = produtoSelect.value;
    const quantidade = parseInt(quantidadeInput.value);
    const valor_total = parseFloat(valorTotalInput.value);
    const data_venda = dataVendaInput.value;

    if (!id_produto || !quantidade || !data_venda)
        return alert('Por favor, preencha todos os campos.');
    
    const venda = {
        id_vendedor: vendedorId,
        id_produto,
        quantidade,
        valor_total,
        data_venda
    };

    try {
        const res = await fetch(`${API_BASE}/vendas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(venda)
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Erro ao registrar venda.');

        alert('Venda registrada com sucesso!');
        vendaForm.reset();
        valorTotalInput.value = '';
    } catch (err) {
        alert(err.message);
    }
});

produtoSelect.addEventListener('change', atualizarValorTotal);
quantidadeInput.addEventListener('input', atualizarValorTotal);

carregarProdutos();