const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
let mode = 'auto'; // 'auto' | 'light' | 'dark'


// Detecta preferência do navegador
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
applyTheme(prefersDark.matches ? 'dark' : 'light');


// Função principal para aplicar tema
function applyTheme(name) {
if (name === 'light') {
root.setAttribute('data-theme', 'light');
} else {
root.removeAttribute('data-theme');
}
}


// Alternância manual do botão de tema
if (themeToggle) {
themeToggle.addEventListener('click', () => {
if (mode === 'auto') {
mode = 'light';
applyTheme('light');
themeToggle.textContent = 'Light';
} else if (mode === 'light') {
mode = 'dark';
applyTheme('dark');
themeToggle.textContent = 'Dark';
} else {
mode = 'auto';
applyTheme(prefersDark.matches ? 'dark' : 'light');
themeToggle.textContent = 'Auto';
}
});
}


// Atualiza o tema se o usuário alterar a preferência do sistema
prefersDark.addEventListener('change', (e) => {
if (mode === 'auto') applyTheme(e.matches ? 'dark' : 'light');
});