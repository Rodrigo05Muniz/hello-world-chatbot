# 🤖 Hello World - Sistema de Chatbot Inteligente

![Go Version](https://img.shields.io/badge/Go-1.21+-00ADD8?style=flat&logo=go)
![React Version](https://img.shields.io/badge/React-18.2+-61DAFB?style=flat&logo=react)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-success)

Sistema completo de chatbot para atendimento ao cliente, combinando automação com inteligência artificial. Desenvolvido com **Go**, **React** e **Groq API**.

<p align="center">
  <img src="https://img.shields.io/badge/Chat-Simples-blue" alt="Chat Simples">
  <img src="https://img.shields.io/badge/Chat-IA-purple" alt="Chat IA">
  <img src="https://img.shields.io/badge/Terminal-CLI-green" alt="Terminal">
</p>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias](#-tecnologias)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Instalação](#-instalação)
- [Configuração](#️-configuração)
- [Como Usar](#-como-usar)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [API Endpoints](#-api-endpoints)
- [Exemplos](#-exemplos)
- [Troubleshooting](#-troubleshooting)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)
- [Contato](#-contato)

---

## 🎯 Sobre o Projeto

**Hello World** é uma solução completa de chatbot que oferece duas modalidades de atendimento:

1. **💬 Chat Simples** - Baseado em regras predefinidas com máquina de estados
2. **🤖 Chat IA** - Powered by Groq API com modelo Llama 3.1

O sistema simula um atendimento de loja virtual via WhatsApp, oferecendo três canais principais:
- 📞 Atendimento ao Cliente
- 🛍️ Catálogo de Produtos
- 💰 Departamento Financeiro

### ✨ Destaques

- ⚡ **Ultra-rápido**: Respostas em ~0.5 segundos com Groq
- 🆓 **100% Gratuito**: Usa API gratuita da Groq
- 🎨 **Interface Moderna**: Design dark mode inspirado no ChatGPT
- 📱 **Responsivo**: Funciona em desktop, tablet e mobile
- 🔒 **Seguro**: Gerenciamento adequado de credenciais e CORS
- 📊 **Escalável**: Arquitetura preparada para crescimento

---

## 🛠 Tecnologias

### Frontend
- **React 18.2** - Biblioteca UI
- **React Hooks** - useState, useRef, useEffect
- **Fetch API** - Requisições HTTP
- **CSS3** - Variáveis customizadas e flexbox

### Backend
- **Go 1.21** - Linguagem de programação
- **net/http** - Servidor HTTP nativo
- **encoding/json** - Serialização JSON
- **rs/cors** - Middleware CORS
- **godotenv** - Gerenciamento de env vars

### Inteligência Artificial
- **Groq API** - Plataforma de inferência IA
- **Llama 3.1 (8B)** - Modelo de linguagem
- **Context Management** - Histórico de conversação

### DevOps
- **Git** - Controle de versão
- **npm** - Gerenciador de pacotes JS
- **Go Modules** - Gerenciador de dependências Go

---

## 🚀 Funcionalidades

### Chat Simples (Regras Predefinidas)
- ✅ Respostas instantâneas
- ✅ Menu de opções estruturado
- ✅ Máquina de estados finitos
- ✅ Sem custos de API
- ✅ Comportamento previsível

### Chat IA (Groq + Llama 3.1)
- ✅ Compreensão de linguagem natural
- ✅ Respostas personalizadas
- ✅ Mantém contexto (10 mensagens)
- ✅ Prompt de sistema customizado
- ✅ Indicador de digitação animado
- ✅ Tratamento de erros robusto

### Terminal CLI (Go)
- ✅ Interface de linha de comando
- ✅ Mesmo fluxo do chat web
- ✅ Formatação visual com emojis
- ✅ Compatível com Windows/Linux/Mac

---

## 🏗 Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Documentação │  │ Chat Simples │  │   Chat IA    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP (Fetch API)
                         ▼
┌─────────────────────────────────────────────────────────┐
│                     BACKEND (Go API)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ CORS Handler │  │ JSON Parser  │  │   Logging    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────┐
│                    GROQ API (External)                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │        Llama 3.1 - 8B Instant Model              │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 Instalação

### Pré-requisitos

- **Node.js** >= 14.0.0 ([Download](https://nodejs.org/))
- **Go** >= 1.21 ([Download](https://go.dev/dl/))
- **Git** ([Download](https://git-scm.com/))

### Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/hello-world-chatbot.git
cd hello-world-chatbot
```

### Instalar Dependências

**Frontend:**
```bash
cd web
npm install
```

**Backend:**
```bash
cd backend
go mod download
```

---

## ⚙️ Configuração

### 1. Obter Chave Groq API (Gratuita)

1. Acesse: [https://console.groq.com/](https://console.groq.com/)
2. Faça login com Google/GitHub
3. Vá em **API Keys**
4. Clique em **Create API Key**
5. Copie a chave (começa com `gsk_...`)

### 2. Configurar Backend

Crie o arquivo `backend/.env`:

```env
GROQ_API_KEY=gsk_sua_chave_aqui
PORT=8080
```

### 3. Configurar Frontend (Opcional)

Crie o arquivo `web/.env`:

```env
REACT_APP_API_URL=http://localhost:8080
```

---

## 🎮 Como Usar

### Executar Backend

```bash
cd backend
go run main.go
```

**Saída esperada:**
```
🚀 Servidor rodando na porta 8080
📡 Health check: http://localhost:8080/health
💬 Chat endpoint: http://localhost:8080/api/chat
🤖 Usando Groq API (llama-3.1-8b-instant)
```

### Executar Frontend

Em outro terminal:

```bash
cd web
npm start
```

**Abre automaticamente:** [http://localhost:3000](http://localhost:3000)

### Executar Terminal CLI (Opcional)

```bash
cd terminal
go run main.go
```

---

## 📁 Estrutura de Pastas

```
hello-world-chatbot/
│
├── terminal/                    # Aplicação CLI (Go)
│   ├── main.go
│   └── go.mod
│
├── backend/                     # API REST (Go)
│   ├── main.go                  # Servidor + Groq integration
│   ├── go.mod
│   ├── go.sum
│   └── .env                     # API keys (gitignored)
│
└── web/                         # Frontend (React)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── Documentation.jsx
    │   │   ├── ChatInterface.jsx
    │   │   └── ChatGPTInterface.jsx
    │   ├── styles/
    │   │   ├── variables.css
    │   │   ├── sidebar.css
    │   │   ├── documentation.css
    │   │   └── chat.css
    │   ├── services/
    │   │   └── api.js
    │   ├── utils/
    │   │   └── chatbot.js
    │   ├── App.jsx
    │   └── index.js
    ├── .env                     # Backend URL (gitignored)
    └── package.json
```

---

## 🔌 API Endpoints

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "ok"
}
```

### Chat com IA
```http
POST /api/chat
Content-Type: application/json
```

**Request:**
```json
{
  "message": "Olá, quero saber sobre produtos",
  "history": [
    {
      "role": "user",
      "content": "Mensagem anterior"
    },
    {
      "role": "assistant",
      "content": "Resposta anterior"
    }
  ]
}
```

**Response:**
```json
{
  "response": "Olá! Temos diversos produtos disponíveis..."
}
```

**Error Response:**
```json
{
  "error": "Descrição do erro"
}
```

---

## 💡 Exemplos

### Exemplo de Uso - Chat Simples

```
Usuário: 2
Bot: Aqui está o catálogo de produtos da loja, pode fazer o pedido 
     online e nós enviaremos e chegaremos na sua casa dentro de 20 minutos.

Usuário: Quero uma pizza
Bot: Ok! Nossa equipe já está preparando seu produto a pronta entrega!
```

### Exemplo de Uso - Chat IA

```
Usuário: Quais formas de pagamento vocês aceitam?
Bot: Na Hello World, aceitamos diversas formas de pagamento para sua 
     comodidade: cartão de crédito, débito, PIX e boleto bancário. 
     Para parcelamentos ou outras dúvidas financeiras, posso conectá-lo 
     com nosso departamento financeiro. Como posso ajudar?
```

### Exemplo de Código - Integração

```javascript
// Frontend - Enviando mensagem para API
import { sendMessageToGPT } from './services/api';

const response = await sendMessageToGPT('Olá!', history);
console.log(response); // Resposta da IA
```

```go
// Backend - Processando requisição
func handleChat(w http.ResponseWriter, r *http.Request) {
    var req ChatRequest
    json.NewDecoder(r.Body).Decode(&req)
    
    response, err := callGroqAPI(messages)
    // ...
}
```

---

## 🐛 Troubleshooting

### Erro: "Port 8080 already in use"

**Solução:**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <número> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

### Erro: "OPENAI_API_KEY not configured"

**Solução:**
- Verifique se o arquivo `backend/.env` existe
- Confirme que a chave começa com `gsk_`
- Certifique-se de não ter espaços extras

### Erro: "Failed to fetch"

**Solução:**
- Confirme que o backend está rodando
- Teste: [http://localhost:8080/health](http://localhost:8080/health)
- Verifique o console do navegador (F12)

### Erro: "insufficient_quota"

**Solução:**
- Sua chave OpenAI está sem créditos
- Use Groq API (gratuita) conforme o código atual
- Ou adicione créditos na OpenAI

### Frontend não inicia

**Solução:**
```bash
cd web
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm start
```

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos:

1. **Fork** o projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

### Diretrizes

- Escreva código limpo e documentado
- Siga as convenções do Go e JavaScript
- Adicione testes quando possível
- Atualize a documentação se necessário

---

## 📝 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---

## 📞 Contato

**Projeto:** Hello World Chatbot  
**Repositório:** [https://github.com/seu-usuario/hello-world-chatbot](https://github.com/seu-usuario/hello-world-chatbot)

### Desenvolvido por
- Seu Nome - [@seu_twitter](https://twitter.com/seu_twitter)
- Email: seu.email@example.com

---

## 🙏 Agradecimentos

- [React](https://react.dev/) - Framework frontend
- [Go](https://go.dev/) - Linguagem backend
- [Groq](https://groq.com/) - Plataforma de IA
- [Llama 3.1](https://ai.meta.com/llama/) - Modelo de linguagem
- Comunidade Open Source 💚

---

## 📊 Status do Projeto

- ✅ Chat Simples - **Completo**
- ✅ Chat IA - **Completo**
- ✅ Terminal CLI - **Completo**
- ✅ Documentação - **Completo**
- 🔄 Autenticação - **Planejado**
- 🔄 Banco de Dados - **Planejado**
- 🔄 Dashboard Admin - **Planejado**

---

<p align="center">
  Feito com ❤️ e ☕
</p>

<p align="center">
  <a href="#-índice">⬆ Voltar ao topo</a>
</p>
