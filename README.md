#  Projeto de Treinamento – Organização de Arquivos, Banco de Dados e Back-end

Este projeto foi desenvolvido durante as aulas de **Programador web**, com foco em **organização de arquivos**, **estrutura de banco de dados** e **integração com back-end**.  
O objetivo é aplicar boas práticas no desenvolvimento web, criando uma base sólida para projetos futuros.

---

## 📁 Estrutura do Projeto

```
database/
├── controle_vendas.sql # banco de dados
public/
├── index.html        # Página inicial
├── cadastro.html     # Tela de cadastro de usuários ou produtos
├── listagem.html     # Listagem de registros vindos do banco
├── login.html        # Tela de autenticação
├── vendas.html       # Página de controle de vendas
│
├── css/
│   └── estilo.css    # Estilos gerais do site
│
└── js/
    ├── autent.js     # Lógica de autenticação
    ├── listagem.js   # Script para listagem de dados
    ├── tema.js       # Funções de personalização/tema
    └── venda.js      # Controle de vendas e interações
src/
├── controllers/
    └── auth.controller.js       # Controlador para armazenamento de emails, senhas e nome no banco de dados
    └── produtos.controller.js   # Controlador para armazenamento de produtos no banco de dados
    └── vendas.controller.js     # Controlador para armazenamento de vendas, contenco: produtos, nome, preço, entre outros dados
├──routes/
    └── auth.routes.js           # Rota para o controlador e algumas configurações
    └── produtos.routes.js       # Rota para o controlador e algumas configurações
    └── vendas.routes.js         # Rota para o controlador e algumas configurações
├──db.js                         # Arquivo de configuração do projeto
├──server.js                     # Arquivo responsavel para rodar o projeto               
```

---

## 🧠 Conceitos Trabalhados

- Organização de pastas e arquivos dentro de um projeto web  
- Separação de responsabilidades (HTML, CSS, JavaScript, boodstrap e SQL)  
- Estruturação de páginas com foco em CRUD (Cadastro, Leitura, Atualização e Exclusão)  
- Simulação de integração com banco de dados  
- Noções de autenticação e controle de usuários  

---

## ⚙️ Como Executar o Projeto

1. Baixe ou clone este repositório:
   ```bash
   git clone https://github.com/usuario/nome-do-repositorio.git
   ```

2. Abra a pasta `public` no seu editor ou navegador:
   ```bash
   cd public
   ```

3. Inicie o projeto abrindo o arquivo `index.html` no navegador.

> 💡 Caso o projeto possua back-end (Node.js, PHP ou outro), verifique as instruções no arquivo `server.js` ou equivalente, fora isso tem algumas partes do projeto que ainda não funciona corretamente e que precisa de atualização.

---

## 🧰 Tecnologias Utilizadas

- **HTML5**  
- **CSS3**  
- **JavaScript (Vanilla)** 
- **Bootstrap**  
- **Node.js**    
- **MySQL**      
- **GitHub**  
- **VS Code**  

---

## 👨‍💻 Desenvolvido Durante

Atividades práticas de treinamento voltadas para:
- Organização de código e arquivos  
- Criação de interfaces web  
- Princípios básicos de banco de dados e integração back-end  

---

## 📜 Licença

Este projeto foi desenvolvido apenas para fins **educacionais** e **didáticos**.

---

✍️ **Autor:** *Lucas Raphael – Desenvolvimento Web*
