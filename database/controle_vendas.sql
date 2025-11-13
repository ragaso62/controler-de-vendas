CREATE TABLE produtos (
    id_produto SERIAL PRIMARY KEY INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    estoque INT NOT NULL
);
CREATE TABLE clientes (
    id_cliente SERIAL PRIMARY KEY INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    telefone VARCHAR(15),
    endereco TEXT
);
CREATE TABLE vendas (
    id_venda SERIAL PRIMARY KEY INT NOT NULL,
    id_cliente INT NOT NULL,
    id_produto INT NOT NULL,
    data_venda DATE NOT NULL,
    valor_total DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
    FOREIGN KEY (id_produto) REFERENCES produtos(id_produto)
);
