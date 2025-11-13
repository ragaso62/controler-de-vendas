const API_BASE = 'http://localhost:3000/api';

async function carregarVendas(){
  const res = await fetch(`${API_BASE}/vendas`);
  const vendas = await res.json();
  renderizarTabela(vendas);
}

function renderizarTabela(vendas) {
  const tbody = document.getElementById('tabelaBody');
  tbody.innerHTML = '';

  if (vendas.length) {
    tbody.innerHTML= '<tr><td colspan="6" class="text-center small-muted">Nenhuma venda encontrada.</td></tr>';
    return;
  }

  vendas.forEach((v, i) => {
    tbody.insertAdjacentHTML(
      'beforeend',
      `<tr>
        <td>${i + 1}</td>
        <td>${v.produto}</td>
        <td>${v.vendedor}</td>
        <td>${v.quantidade}</td>
        <td>${v.valor_total.toFixed(2)}</td>
        <td>${v.data_venda.split('-').reverse().join('/')}</td>
      </tr>`
    );
  });
}

carregarVendas();
