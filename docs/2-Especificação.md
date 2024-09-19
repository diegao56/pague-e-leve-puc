# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Através de uma análise do problema, foram descobertas duas personas: os doadores, aqueles que desejam doar itens, e os recebedores, que receberão os itens doados. Avaliando o comportamento de cada um desses papéis dentro do sistema, foram levantados requisitos funcionais e não funcionais, de forma a nortear o desenvolvimento do projeto. Com sua elaboração, foram, então, também elaboradas histórias de usuários para guiar a criação do Pegue e Leve.

## Histórias de Usuários

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Doador  | Cadastrar itens para doação           | Que possam ser encontrados por recebedores               |
|Recebedor       | Contactar um doador                 | Organizar a retirada do item |
|Recebedor       | Encontrar um catálogo de itens                 | Facilitar a escolha |
|Recebedor       | Buscar os itens por categorias                 | Filtrar por tipos de itens que me atendem |
|Recebedor       | Aplicar feedbacks e avaliações a doadores                | Que outros recebedores possam saber se aquele doador é confiável |
|Recebedor       | Filtrar os doadores por localização                 | Que possa contactar apenas doadores que se encontram na minha cidade |
|Doador       | Definir a prioridade de doação                 | Que possa me desfazer de itens de acordo com a necessidade e urgência que me atendem |


## Tarefas Técnicas (Tasks)

## História de Usuário HU-001: 
                     Como doador, preciso cadastrar itens para doação, para que possam ser encontrados por recebedores.

## As tarefas técnicas referente a história podem ser:
                   Desenvolver a interface de cadastro de itens: Criar um formulário para inserção de detalhes do item (nome, descrição, categoria).
                   Implementar backend para armazenar itens: Configurar banco de dados e APIs para salvar e recuperar informações dos itens.
                   Validar dados de entrada: Garantir que os campos obrigatórios sejam preenchidos e os dados sejam válidos antes de salvar.
                   
## História de Usuário HU-002: 
                     Como recebedor, gostaria de contactar um doador, a fim de organizar a retirada do item.

## As tarefas técnicas referente a história podem ser:
                   Adicionar campos de telefone ou email ao banco de dados: Incluir no banco de dados campos para armazenar as informações de contato dos doadores, como telefone e email.
                   Atualizar formulário de cadastro dos doadores: Modificar a interface de cadastro para permitir que doadores insiram seus dados de contato de forma opcional ou obrigatória,
                   conforme a política de privacidade.
                   Exibir informações de contato aos recebedores: Disponibilizar os dados de contato do doador na página de detalhes do item, permitindo que o recebedor entre em contato diretamente.
                   
## História de Usuário HU-003: 
                     Como recebedor, gostaria de encontrar um catálogo de itens, para facilitar a escolha.

## As tarefas técnicas referente a história podem ser:
                   Desenvolver página de catálogo de itens: Exibir listagem organizada de todos os itens disponíveis para doação.
                   Implementar listagem dinâmica de itens: Carregar itens do banco de dados com paginação ou scroll infinito.
                   Permitir visualização detalhada dos itens: Disponibilizar informações completas ao clicar em um item específico.
                   
## História de Usuário HU-004: 
                     Como recebedor, gostaria de buscar os itens por categorias, a fim de filtrar por tipos de itens que me atendem.

## As tarefas técnicas referente a história podem ser:
                   Implementar filtragem por categoria: Permitir seleção de categorias para filtrar os itens no catálogo.
                   Criar interface de seleção de categorias: Adicionar menus ou filtros para escolher categorias desejadas.
                   Otimizar consultas de filtragem: Assegurar que a busca por categorias seja rápida e eficiente no banco de dados.
                   
## História de Usuário HU-005: 
                     Como recebedor, gostaria de aplicar feedbacks e avaliações a doadores, para que outros recebedores possam saber se aquele doador é confiável.

## As tarefas técnicas referente a história podem ser:
                   Implementar sistema de avaliações: Criar funcionalidade para recebedores avaliarem e comentarem sobre doadores.
                   Armazenar feedbacks no banco de dados: Adicionar tabelas ou campos para salvar avaliações e comentários.
                   Exibir avaliações nos perfis dos doadores: Mostrar média de avaliações e comentários nos perfis públicos.
                   
## História de Usuário HU-006: 
                     Como recebedor, gostaria de filtrar os doadores por localização, para que possa contactar apenas doadores que se encontram na minha cidade.

## As tarefas técnicas referente a história podem ser:
                   Coletar informações de localização dos doadores: Incluir campos de cidade e estado no cadastro dos doadores.
                   Implementar filtragem por localização: Permitir que recebedores filtrem itens ou doadores com base na localização.
                   Atualizar interface de busca: Adicionar opções de filtro por localização nos mecanismos de busca.
                   
## História de Usuário HU-007: 
                     Como doador, preciso definir a prioridade de doação, para que possa me desfazer de itens de acordo com a necessidade e urgência que me atendem.

## As tarefas técnicas referente a história podem ser:
                   Adicionar campo de prioridade no cadastro de itens: Permitir que doadores definam a prioridade ao cadastrar um item.
                   Atualizar banco de dados para incluir prioridade: Modificar o esquema de dados para armazenar níveis de prioridade.
                   Exibir prioridade nos itens listados: Mostrar indicadores de prioridade no catálogo e permitir ordenação ou filtragem por esse critério.

## Requisitos

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Cadastrar itens para doação | ALTA | 
|RF-002| Possibilitar que o usuário contate um doador   | ALTA |
|RF-003| Oferecer um catálogo de itens, facilitando sua escolha   | ALTA |
|RF-004| Buscar itens por categorias   | MÉDIA |
|RF-005| Aplicar feedback e avaliações de doadores e suas doações   | BAIXA |
|RF-006| Filtrar por localização de doadores   | ALTA |
|RF-007| Definir prioridade de doação, como urgente ou não urgente   | BAIXA |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| O sistema deve ser responsivo para rodar em telas web | MÉDIA | 
|RNF-002| O sistema deve impedir menores de idade de utilizar a plataforma |  ALTA | 

## Restrições

|ID| Restrição                                               |
|--|---------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre.     |
|02| O projeto deverá ser desenvolvido exclusivamente pelos membros da equipe.|
