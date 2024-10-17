## 4. Projeto da Solução

<span style="color:red">Pré-requisitos: <a href="03-Modelagem do Processo de Negocio.md"> Modelagem do Processo de Negocio</a></span>

## 4.1. Arquitetura da solução
Para o planejamento da solução, foi elaborado um diagrama de arquitetura: 


![Diagrama de Arquitetura](images/diagrama.png)

 

 
### 4.2. Protótipos de telas

A partir das atividades identificadas na seção anterior, foi elaborado o protótipo de tela de cada uma delas.
**Home**
![Home](images/Pegue%20e%20Leve-Home.png)
**Cadastro/Login**
![Cadastro/Login](images/Pegue%20e%20Leve-Cadastro.Login.png)
**Perfil**
![Perfil](images/Pegue%20e%20Leve-Perfil.png)
**Cadastro de Doação**
![Cadastro de Doação](images/Pegue%20e%20Leve-Cadastro%20de%20Doação.png)
**Doação**
![Doação](images/Pegue%20e%20Leve-Doação.png)
**Minhas Doações**
![Minhas Doações](images/Pegue%20e%20Leve-Minhas%20Doações.png)
**Busca por categoria**
![Busca por categoria](images/Pegue%20e%20Leve-Categorias.png)
**Resultado da Busca**
![Resultado da busca](images/Pegue%20e%20Leve-Resultado%20de%20pesquisa.png)
**Interesses (Favoritos)**
![Interesses](images/Pegue%20e%20Leve-Interesses.png)



## Diagrama de Classes

Foi também criado um diagrama de classe.

![Diagramas de Classes](images/Pegue%20e%20Leve-Diagrama%20de%20Classes.jpeg)

## Modelo ER

A seguir, Modelo ER elaborado para a solução:


### 4.3. Modelo de dados

O desenvolvimento da solução proposta requer a existência de bases de dados que permitam efetuar os cadastros de dados e controles associados aos processos identificados, assim como recuperações. Foram feitos, portanto, modelos referentes a esses pontos. 

#### 4.3.1 Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]

#### 4.3.2 Esquema Relacional

![Modelo Relacional Pegue e Leve](images/modeloRelacional.png "Modelo Relacional Pegue e Leve.")
---


#### 4.3.3 Modelo Físico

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


### 4.4. Tecnologias


| **Dimensão**   | **Tecnologia**  |
| ---            | ---             |
| SGBD           | MySQL           |
| Front end      | HTML+CSS+JS     |
| Back end       | Java SpringBoot |
| Deploy         | Github Pages    |

