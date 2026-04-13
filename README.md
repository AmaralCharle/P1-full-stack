# Aula 16/03/26 - API Node.js com MongoDB e MySQL

## 📋 Descrição
API REST desenvolvida em Node.js com Express, utilizando MongoDB para usuários e MySQL para carros. Inclui interface web para gerenciamento completo.

## 🚀 Tecnologias Utilizadas
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB** - Banco de dados NoSQL para usuários
- **MySQL** - Banco de dados relacional para carros
- **Docker** - Containerização dos bancos de dados
- **CORS** - Suporte a requisições cross-origin

## 📁 Estrutura do Projeto
```
aula_02/
├── src/
│   ├── app.js              # Configuração principal da aplicação
│   ├── server.js           # Inicialização do servidor
│   ├── routes/
│   │   └── index.js        # Definição das rotas da API
│   ├── controllers/
│   │   ├── userController.js   # Lógica dos usuários (MongoDB)
│   │   └── carroController.js  # Lógica dos carros (MySQL)
│   ├── models/
│   │   ├── userModel.js    # Modelo de usuário (MongoDB)
│   │   └── carroModel.js   # Modelo de carro (MySQL)
│   ├── middlewares/
│   │   ├── logger.js       # Middleware de logging
│   │   └── validateuser.js # Validação de usuários
│   └── config/
│       ├── mongo.js        # Conexão MongoDB
│       └── mysql.js        # Conexão MySQL
├── docker-compose.yml      # Configuração Docker
├── index.html             # Interface web
├── package.json           # Dependências do projeto
└── README.md              # Este arquivo
```

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- Docker Desktop
- Git

### Passos para execução

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd aula_02
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie os bancos de dados:**
   ```bash
   docker-compose up -d
   ```

4. **Inicie o servidor:**
   ```bash
   npm start
   ```

5. **Acesse a aplicação:**
   - API: http://localhost:3000
   - Interface Web: Abra o arquivo `index.html` no navegador

## 📡 Endpoints da API

### Usuários (MongoDB)
- `GET /users` - Listar todos os usuários
- `GET /users/:id` - Buscar usuário por ID
- `POST /users` - Criar novo usuário
- `PUT /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Deletar usuário

### Carros (MySQL)
- `GET /carros` - Listar todos os carros
- `GET /carros/:id` - Buscar carro por ID
- `POST /carros` - Criar novo carro
- `PUT /carros/:id` - Atualizar carro
- `DELETE /carros/:id` - Deletar carro

## 🗄️ Bancos de Dados

### MongoDB
- **Container:** mongo_fullstack
- **Porta:** 27017
- **Banco:** meuBanco

### MySQL
- **Container:** mysql_fullstack
- **Porta:** 3307
- **Banco:** loja_de_carros
- **Usuário:** user_fullstack
- **Senha:** password123

## 🎯 Funcionalidades
- ✅ CRUD completo de usuários (MongoDB)
- ✅ CRUD completo de carros (MySQL)
- ✅ Interface web responsiva
- ✅ Validação de dados
- ✅ Middleware de logging
- ✅ Suporte a CORS
- ✅ Containerização com Docker

## 📝 Exemplo de Uso

### Criar um usuário:
```bash
POST http://localhost:3000/users
Content-Type: application/json

{
  "nome": "João Silva"
}
```

### Criar um carro:
```bash
POST http://localhost:3000/carros
Content-Type: application/json

{
  "marca": "Toyota",
  "modelo": "Corolla"
}
```

## 🤝 Contribuição
1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença
Este projeto está sob a licença MIT.

---

**Desenvolvido durante a aula do dia 16/03/2026** 📚