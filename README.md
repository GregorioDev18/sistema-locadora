
# Sistema de Locadora

Projeto acadêmico de desenvolvimento de um sistema de gerenciamento de locadora.

## Tecnologias

### Backend

- Java 21
- Spring Boot 4.2.0
- Spring WebMVC
- Spring Data JPA
- Hibernate
- MariaDB
- Maven

### Frontend

- React
- Vite
- JavaScript
- Bootstrap

## Arquitetura

O sistema utiliza arquitetura cliente-servidor.

O backend disponibiliza uma API REST que recebe e retorna dados no formato JSON. O frontend React consome os endpoints da API por meio de requisições HTTP.

## Organização do backend

Cada módulo possui:

- controller: endpoints da API.
- dto: objetos de transferência de dados.
- entity: entidades mapeadas no banco.
- repository: acesso e persistência dos dados.
- service: regras de negócio.

## Divisão da equipe

| Módulo       | Responsável | Entidades                                       |
| ------------- | ------------ | ----------------------------------------------- |
| locacao       | Integrante 1 | Locacao, ItemLocacao                            |
| midia         | Integrante 2 | Midia, Exemplar                                 |
| cliente       | Raissa       | Cliente, Cidade, Estado                         |
| catalogo      | João Vitor  | Ator, Genero                                    |
| classificacao | Rebeca       | Tipo, ClassificacaoEtaria, ClassificacaoInterna |

## Convenções de desenvolvimento

- Utilizar nomes de classes em PascalCase.
- Utilizar atributos e métodos em camelCase.
- Manter os nomes das tabelas e colunas originais do modelo do banco.
- Criar DTOs para entrada e saída de dados da API.
- Manter as regras de negócio nas classes Service.
- Não acessar o banco diretamente pelos Controllers.
- Utilizar as exceções compartilhadas em `shared.exception`.
- Manter os endpoints organizados sob o prefixo `/api`.
- Não alterar a estrutura do banco sem alinhamento com a equipe.

## Tratamento de erros

| Situação                | Código HTTP |
| ------------------------- | ------------ |
| Dados inválidos          | 400          |
| Registro não encontrado  | 404          |
| Regra de negócio violada | 409          |
| Erro interno              | 500          |

## Banco de dados

- SGBD: MariaDB
- Banco: locadora
- Modelo de referência: ModeloBanco.mwb

A estrutura das entidades deve respeitar o modelo disponibilizado pelo professor.

## Execução do backend

Na raiz do projeto, executar:

```bash
mvn spring-boot:run
```

A API será disponibilizada em:

http://localhost:8080
