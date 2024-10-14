-- Criação da tabela Usuário
CREATE TABLE Usuario (
    Email VARCHAR(100) PRIMARY KEY,
    Senha VARCHAR(255) NOT NULL,
    DataNascimento DATE NOT NULL,
    Telefone VARCHAR(20) NOT NULL,
    Cidade VARCHAR(100) NOT NULL,
    Foto VARCHAR(255) NOT NULL,
    MediaAvaliacao DECIMAL(3, 2) NOT NULL,
    InteressesEmDoacoes TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Criação da tabela Doação
CREATE TABLE Doacao (
    DoacaoID INT AUTO_INCREMENT PRIMARY KEY,
    Doador VARCHAR(100) NOT NULL,
    Fotos VARCHAR(255) NOT NULL,
    Titulo VARCHAR(255) NOT NULL,
    Categoria VARCHAR(100) NOT NULL,
    Contato VARCHAR(50) NOT NULL,
    Cidade VARCHAR(100) NOT NULL,
    Descricao TEXT NOT NULL,
    Encerrada TINYINT(1) NOT NULL,
    Prioridade INT NOT NULL,
    EntregaOuRetirada ENUM('Entrega', 'Retirada') NOT NULL,
    Avaliacao DECIMAL(3, 2) NOT NULL,
    FOREIGN KEY (Doador) REFERENCES Usuario(Email),
    INDEX idx_Doador (Doador)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;




