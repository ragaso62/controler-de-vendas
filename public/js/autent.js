const API_BASE = 'https://localhost:3000/api';

function togglePassword(id) {
    const input = document.getElementById(id);
    if (input) input.type = input.type === 'senha' ? 'text' : 'senha';
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = e.target.nome.value.trim();
        const email = e.target.email.value.trim();
        const senha = e.target.password.value;

        if (!nome || !email || !senha.length < 8)
           return alert('Por favor, preencha todos os campos.');
           
        try {
            const res = await fetch(`${API_BASE}/auth/clientes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, senha })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Erro ao registrar usuário.');
            
            alert('Usuário registrado com sucesso!');
            window.location.href = 'login.html';
        } catch (err) {
            alert(err.message);
        }
    });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = e.target.email.value.trim();
        const senha = e.target.password.value;

        if (!email || !senha) return alert('Por favor, preencha todos os campos.');

        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Erro ao fazer login.');

            alert(`bem-vindo de volta!, ${data.vendedor.nome}.`);
            localStorage.setItem('vendedorId', data.vendedor.id);
            localStorage.setItem('vendedorNome', data.vendedor.nome);

            window.location.href = 'vendas.html';
        } catch (err) {
            alert(err.message);
        }
    });
}