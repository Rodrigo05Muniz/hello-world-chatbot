import React from 'react';
import '../styles/documentation.css';

const Documentation = () => {
    return (
        <div className="documentation-container">
            <h1 className="documentation-title">Hello World</h1>
            
            <p className="documentation-description">
                Sistema completo de chatbot automatizado para atendimento ao cliente, 
                desenvolvido com Go e React, oferecendo duas modalidades de atendimento: 
                regras predefinidas e inteligência artificial.
            </p>

            {/* SOBRE O PROJETO */}
            <section className="documentation-section">
                <h2 className="section-title">Sobre o Projeto</h2>
                <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--cor-texto-secondary)' }}>
                    O Hello World é uma solução completa de chatbot que combina automação com inteligência 
                    artificial para proporcionar atendimento ao cliente eficiente e personalizado. O sistema 
                    simula um atendimento de loja virtual via WhatsApp, oferecendo três canais principais: 
                    suporte ao cliente, catálogo de produtos e departamento financeiro.
                </p>
                <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--cor-texto-secondary)', marginTop: '16px' }}>
                    O projeto foi desenvolvido com foco em escalabilidade, performance e experiência do usuário, 
                    utilizando as melhores práticas de desenvolvimento web moderno e arquitetura de APIs RESTful.
                </p>
            </section>

            {/* TECNOLOGIAS */}
            <section className="documentation-section">
                <h2 className="section-title">Tecnologias Utilizadas</h2>
                
                <div style={{ marginBottom: '24px' }}>
                    <h3 className="subsection-title">Frontend (React 18)</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>React 18.2.0:</strong> Biblioteca JavaScript declarativa para construção 
                            de interfaces de usuário modernas e responsivas
                        </li>
                        <li className="documentation-list-item">
                            <strong>React Hooks:</strong> useState para gerenciamento de estado local, useRef 
                            para referências DOM e scroll automático, useEffect para efeitos colaterais e 
                            sincronização com o backend
                        </li>
                        <li className="documentation-list-item">
                            <strong>Fetch API:</strong> Comunicação assíncrona com o backend através de 
                            requisições HTTP POST/GET
                        </li>
                        <li className="documentation-list-item">
                            <strong>CSS Modules:</strong> Estilização modular com variáveis CSS customizadas 
                            para tema dark mode consistente
                        </li>
                    </ul>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 className="subsection-title">Backend (Go 1.21)</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>Go (Golang):</strong> Linguagem de programação compilada, eficiente e 
                            com excelente suporte para concorrência
                        </li>
                        <li className="documentation-list-item">
                            <strong>net/http:</strong> Servidor HTTP nativo do Go para criação da API RESTful
                        </li>
                        <li className="documentation-list-item">
                            <strong>encoding/json:</strong> Serialização e deserialização de dados JSON
                        </li>
                        <li className="documentation-list-item">
                            <strong>github.com/rs/cors:</strong> Middleware CORS para permitir requisições 
                            cross-origin do frontend
                        </li>
                        <li className="documentation-list-item">
                            <strong>github.com/joho/godotenv:</strong> Carregamento de variáveis de ambiente 
                            do arquivo .env para configuração segura
                        </li>
                    </ul>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 className="subsection-title">Inteligência Artificial</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>Groq API:</strong> Plataforma de inferência de IA ultra-rápida com 
                            modelos de linguagem avançados
                        </li>
                        <li className="documentation-list-item">
                            <strong>Modelo llama-3.1-8b-instant:</strong> Modelo de linguagem com 8 bilhões 
                            de parâmetros, otimizado para velocidade e qualidade nas respostas
                        </li>
                        <li className="documentation-list-item">
                            <strong>Context Management:</strong> Sistema de histórico de conversação com 
                            limite de 10 mensagens para manter contexto relevante
                        </li>
                    </ul>
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <h3 className="subsection-title">Terminal (Go CLI)</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>bufio:</strong> Scanner para leitura eficiente de input do usuário 
                            linha por linha
                        </li>
                        <li className="documentation-list-item">
                            <strong>fmt:</strong> Formatação e impressão de texto no console
                        </li>
                        <li className="documentation-list-item">
                            <strong>strings:</strong> Manipulação de strings (TrimSpace, ToLower)
                        </li>
                        <li className="documentation-list-item">
                            <strong>os:</strong> Acesso ao sistema operacional (stdin, stdout, stderr)
                        </li>
                    </ul>
                </div>
            </section>

            {/* ARQUITETURA */}
            <section className="documentation-section">
                <h2 className="section-title">Arquitetura do Sistema</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Camada de Apresentação (Frontend)</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', lineHeight: '1.7' }}>
                        Interface web desenvolvida em React com design responsivo e tema escuro. 
                        Possui navegação SPA (Single Page Application) com três páginas principais: 
                        documentação, chat simples e chat com IA. Utiliza componentes modulares e 
                        reutilizáveis para manutenção facilitada.
                    </p>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Camada de Serviços (Backend)</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', lineHeight: '1.7' }}>
                        API RESTful em Go que atua como intermediário entre o frontend e a Groq API. 
                        Implementa validação de requisições, tratamento de erros, logging detalhado e 
                        injeção de contexto personalizado para o modelo de IA. Suporta CORS para 
                        comunicação segura entre diferentes origens.
                    </p>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Camada de IA (Groq)</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', lineHeight: '1.7' }}>
                        Serviço externo de inferência de IA que processa as mensagens e gera respostas 
                        contextualizadas. O sistema envia um prompt de sistema personalizado que define 
                        o comportamento e conhecimento do assistente virtual.
                    </p>
                </div>
            </section>

            {/* MODALIDADES DE CHAT */}
            <section className="documentation-section">
                <h2 className="section-title">Modalidades de Atendimento</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">💬 Chat Simples (Regras Predefinidas)</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', marginBottom: '12px' }}>
                        Sistema baseado em máquina de estados finitos com respostas predefinidas. 
                        Ideal para fluxos de atendimento estruturados e previsíveis.
                    </p>
                    <ul className="documentation-list" style={{ marginTop: '12px' }}>
                        <li className="documentation-list-item">
                            <strong>Vantagens:</strong> Resposta instantânea, sem custos de API, 
                            comportamento totalmente previsível
                        </li>
                        <li className="documentation-list-item">
                            <strong>Limitações:</strong> Não compreende linguagem natural, limitado 
                            às opções programadas
                        </li>
                        <li className="documentation-list-item">
                            <strong>Uso recomendado:</strong> Menu de opções, FAQs, direcionamento 
                            de departamentos
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">🤖 Chat GPT (Inteligência Artificial)</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', marginBottom: '12px' }}>
                        Sistema baseado em IA com modelo de linguagem natural. Compreende contexto, 
                        mantém histórico de conversação e fornece respostas personalizadas.
                    </p>
                    <ul className="documentation-list" style={{ marginTop: '12px' }}>
                        <li className="documentation-list-item">
                            <strong>Vantagens:</strong> Compreensão de linguagem natural, respostas 
                            personalizadas, mantém contexto da conversa
                        </li>
                        <li className="documentation-list-item">
                            <strong>Recursos:</strong> Histórico de 10 mensagens, prompt de sistema 
                            customizado, indicador de digitação
                        </li>
                        <li className="documentation-list-item">
                            <strong>Performance:</strong> Resposta em ~0.5 segundos (Groq), 100% 
                            gratuito com rate limit de 30 req/min
                        </li>
                        <li className="documentation-list-item">
                            <strong>Uso recomendado:</strong> Dúvidas complexas, atendimento 
                            personalizado, consultas detalhadas
                        </li>
                    </ul>
                </div>
            </section>

            {/* FUNCIONALIDADES */}
            <section className="documentation-section">
                <h2 className="section-title">Funcionalidades Detalhadas</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Opção 1 - Atendimento ao Cliente</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', margin: 0 }}>
                        Redireciona o cliente para a equipe de atendimento humano com estimativa de 
                        resposta em 5 minutos. Útil para questões que requerem intervenção humana ou 
                        casos específicos não cobertos pelo chatbot. O sistema registra a solicitação 
                        e notifica a equipe disponível.
                    </p>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Opção 2 - Catálogo de Produtos</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', margin: 0 }}>
                        Apresenta o catálogo completo de produtos da loja e permite pedidos online. 
                        Após o cliente fazer o pedido, o sistema confirma automaticamente o preparo e 
                        informa o prazo de entrega de 20 minutos. Integração futura pode incluir 
                        sistema de pagamento e rastreamento em tempo real.
                    </p>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Opção 3 - Departamento Financeiro</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', margin: 0 }}>
                        Conecta o cliente com o departamento financeiro para questões relacionadas a 
                        pagamentos, faturas, cobranças, parcelamentos e negociações. Sistema preparado 
                        para integração com APIs de pagamento e sistemas ERP.
                    </p>
                </div>
            </section>

            {/* ESTRUTURA TÉCNICA */}
            <section className="documentation-section">
                <h2 className="section-title">Estrutura Técnica do Código</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Backend - Variáveis e Estruturas Principais</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>apiKey (string):</strong> Chave de autenticação da Groq API, 
                            carregada de variável de ambiente
                        </li>
                        <li className="documentation-list-item">
                            <strong>Message (struct):</strong> Estrutura que representa uma mensagem 
                            com campos Role (user/assistant/system) e Content (texto)
                        </li>
                        <li className="documentation-list-item">
                            <strong>ChatRequest (struct):</strong> Requisição do frontend contendo 
                            mensagem atual e histórico de conversação
                        </li>
                        <li className="documentation-list-item">
                            <strong>ChatResponse (struct):</strong> Resposta ao frontend com texto 
                            da resposta ou mensagem de erro
                        </li>
                        <li className="documentation-list-item">
                            <strong>GroqRequest/GroqResponse (structs):</strong> Estruturas para 
                            comunicação com a API da Groq
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Frontend - Estados e Hooks</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>messages (useState):</strong> Array de objetos contendo todas as 
                            mensagens da conversa com propriedades text e sender
                        </li>
                        <li className="documentation-list-item">
                            <strong>inputValue (useState):</strong> Valor atual do campo de input 
                            controlado pelo React
                        </li>
                        <li className="documentation-list-item">
                            <strong>isLoading (useState):</strong> Flag booleana indicando se está 
                            aguardando resposta da API
                        </li>
                        <li className="documentation-list-item">
                            <strong>conversationState (useState):</strong> Estado atual da conversa 
                            no chat simples (inicial, aguardando_opcao, aguardando_pedido)
                        </li>
                        <li className="documentation-list-item">
                            <strong>messagesEndRef (useRef):</strong> Referência para o último elemento 
                            da lista de mensagens, usado para scroll automático
                        </li>
                        <li className="documentation-list-item">
                            <strong>useEffect:</strong> Hook que executa scrollToBottom sempre que o 
                            array de mensagens é atualizado
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Terminal - Variáveis e Fluxo</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            <strong>reader (bufio.Scanner):</strong> Scanner que lê input do usuário 
                            linha por linha do stdin
                        </li>
                        <li className="documentation-list-item">
                            <strong>estadoAtual (EstadoConversa):</strong> Type string personalizado 
                            que controla o estado da máquina de estados
                        </li>
                        <li className="documentation-list-item">
                            <strong>mensagemUsuario (string):</strong> Input do usuário após trim de 
                            espaços em branco
                        </li>
                        <li className="documentation-list-item">
                            <strong>respostaBot (string):</strong> Mensagem que será exibida como 
                            resposta do bot
                        </li>
                    </ul>
                </div>
            </section>

            {/* FLUXO DE EXECUÇÃO */}
            <section className="documentation-section">
                <h2 className="section-title">Fluxo de Execução</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Chat com IA - Fluxo Completo</h3>
                    <ol className="documentation-list">
                        <li className="documentation-list-item">
                            Usuário digita mensagem no input e pressiona Enter ou clica em Enviar
                        </li>
                        <li className="documentation-list-item">
                            React adiciona mensagem ao estado local e exibe na interface
                        </li>
                        <li className="documentation-list-item">
                            Frontend prepara histórico (últimas 10 mensagens) e envia requisição POST 
                            para /api/chat
                        </li>
                        <li className="documentation-list-item">
                            Backend valida requisição, adiciona prompt de sistema e histórico
                        </li>
                        <li className="documentation-list-item">
                            Backend envia requisição para Groq API com modelo llama-3.1-8b-instant
                        </li>
                        <li className="documentation-list-item">
                            Groq processa mensagem com contexto e retorna resposta gerada pela IA
                        </li>
                        <li className="documentation-list-item">
                            Backend extrai resposta do JSON e retorna para o frontend
                        </li>
                        <li className="documentation-list-item">
                            React adiciona resposta do bot ao estado e exibe na interface
                        </li>
                        <li className="documentation-list-item">
                            useEffect detecta mudança e executa scroll automático para o fim
                        </li>
                    </ol>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Chat Simples - Máquina de Estados</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', lineHeight: '1.7' }}>
                        O chat simples utiliza uma máquina de estados finitos. Cada estado determina 
                        quais opções são válidas e para qual estado transicionar. Estados possíveis:
                    </p>
                    <ul className="documentation-list" style={{ marginTop: '12px' }}>
                        <li className="documentation-list-item">
                            <strong>inicial:</strong> Exibe menu de boas-vindas automaticamente
                        </li>
                        <li className="documentation-list-item">
                            <strong>aguardando_opcao:</strong> Aguarda usuário escolher 1, 2, 3 ou sair
                        </li>
                        <li className="documentation-list-item">
                            <strong>aguardando_pedido:</strong> Aguarda confirmação do pedido após 
                            escolher opção de produtos
                        </li>
                    </ul>
                </div>
            </section>

            {/* SEGURANÇA E BOAS PRÁTICAS */}
            <section className="documentation-section">
                <h2 className="section-title">Segurança e Boas Práticas</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Gerenciamento de Credenciais</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            API Keys armazenadas em arquivo .env (nunca commitado no Git)
                        </li>
                        <li className="documentation-list-item">
                            .gitignore configurado para ignorar arquivos sensíveis (.env, node_modules)
                        </li>
                        <li className="documentation-list-item">
                            Validação de presença de API Key na inicialização do servidor
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Tratamento de Erros</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Try-catch em todas as operações assíncronas do frontend
                        </li>
                        <li className="documentation-list-item">
                            Logging detalhado no backend para debugging e monitoramento
                        </li>
                        <li className="documentation-list-item">
                            Mensagens de erro amigáveis para o usuário final
                        </li>
                        <li className="documentation-list-item">
                            Validação de status HTTP e estrutura de resposta da API
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">CORS e Segurança de Rede</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Whitelist de origens permitidas (localhost:3000, localhost:3001)
                        </li>
                        <li className="documentation-list-item">
                            Headers de segurança configurados corretamente
                        </li>
                        <li className="documentation-list-item">
                            Validação de métodos HTTP (apenas POST para /api/chat)
                        </li>
                    </ul>
                </div>
            </section>

            {/* COMO USAR */}
            <section className="documentation-section">
                <h2 className="section-title">Como Usar o Sistema</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">1. Configuração Inicial</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Obter chave gratuita da Groq em: https://console.groq.com/
                        </li>
                        <li className="documentation-list-item">
                            Criar arquivo backend/.env com GROQ_API_KEY=sua_chave
                        </li>
                        <li className="documentation-list-item">
                            Instalar dependências Go: cd backend && go mod download
                        </li>
                        <li className="documentation-list-item">
                            Instalar dependências React: cd web && npm install
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">2. Execução</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Terminal 1: cd backend && go run main.go (porta 8080)
                        </li>
                        <li className="documentation-list-item">
                            Terminal 2: cd web && npm start (porta 3000)
                        </li>
                        <li className="documentation-list-item">
                            Terminal 3 (opcional): cd terminal && go run main.go (CLI)
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">3. Testando as Funcionalidades</h3>
                    <p style={{ color: 'var(--cor-texto-secondary)', lineHeight: '1.7' }}>
                        Acesse http://localhost:3000 e explore as três páginas disponíveis na barra 
                        lateral. No Chat Simples, teste as opções 1, 2 e 3. No Chat GPT, faça 
                        perguntas complexas como "Quais produtos vocês têm disponíveis?" ou "Como 
                        funciona a entrega?". O sistema mantém contexto da conversa automaticamente.
                    </p>
                </div>
            </section>

            {/* EXPANSÕES FUTURAS */}
            <section className="documentation-section">
                <h2 className="section-title">Possíveis Expansões Futuras</h2>
                
                <div className="feature-card">
                    <h3 className="feature-title">Funcionalidades Técnicas</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Autenticação de usuários com JWT tokens
                        </li>
                        <li className="documentation-list-item">
                            Banco de dados para persistência de conversas e histórico
                        </li>
                        <li className="documentation-list-item">
                            WebSockets para comunicação em tempo real
                        </li>
                        <li className="documentation-list-item">
                            Cache de respostas frequentes com Redis
                        </li>
                        <li className="documentation-list-item">
                            Sistema de filas para processamento assíncrono
                        </li>
                        <li className="documentation-list-item">
                            Monitoramento com Prometheus e Grafana
                        </li>
                    </ul>
                </div>

                <div className="feature-card">
                    <h3 className="feature-title">Funcionalidades de Negócio</h3>
                    <ul className="documentation-list">
                        <li className="documentation-list-item">
                            Integração com gateway de pagamento (Stripe, PayPal)
                        </li>
                        <li className="documentation-list-item">
                            Sistema de rastreamento de pedidos em tempo real
                        </li>
                        <li className="documentation-list-item">
                            Análise de sentimento das conversas
                        </li>
                        <li className="documentation-list-item">
                            Dashboard administrativo com métricas de atendimento
                        </li>
                        <li className="documentation-list-item">
                            Sistema de avaliação e feedback pós-atendimento
                        </li>
                        <li className="documentation-list-item">
                            Suporte multilíngue automático
                        </li>
                    </ul>
                </div>
            </section>

            {/* RECURSOS ADICIONAIS */}
            <section className="documentation-section">
                <h2 className="section-title">Recursos e Links Úteis</h2>
                <ul className="documentation-list">
                    <li className="documentation-list-item">
                        <strong>Documentação React:</strong> https://react.dev/
                    </li>
                    <li className="documentation-list-item">
                        <strong>Documentação Go:</strong> https://go.dev/doc/
                    </li>
                    <li className="documentation-list-item">
                        <strong>Groq Console:</strong> https://console.groq.com/
                    </li>
                    <li className="documentation-list-item">
                        <strong>Modelos Groq:</strong> https://console.groq.com/docs/models
                    </li>
                    <li className="documentation-list-item">
                        <strong>CORS em Go:</strong> https://github.com/rs/cors
                    </li>
                </ul>
            </section>

            {/* CRÉDITOS */}
            <section className="documentation-section">
                <h2 className="section-title">Créditos e Licença</h2>
                <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--cor-texto-secondary)' }}>
                    Projeto desenvolvido como demonstração de integração entre tecnologias modernas de 
                    frontend, backend e inteligência artificial. Código aberto para fins educacionais.
                </p>
                <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--cor-texto-secondary)', marginTop: '16px' }}>
                    <strong>Tecnologias utilizadas:</strong> React 18 (Frontend), Go 1.21 (Backend), 
                    Groq API com modelo Llama 3.1 (IA), CSS3 com variáveis customizadas (Estilização).
                </p>
                <p style={{ fontSize: '16px', lineHeight: '1.7', color: 'var(--cor-texto-secondary)', marginTop: '16px' }}>
                    <strong>Licença:</strong> MIT License - Livre para uso, modificação e distribuição 
                    com atribuição dos autores originais.
                </p>
            </section>

            {/* RODAPÉ COM INSTRUÇÕES */}
            <section style={{ 
                marginTop: '60px', 
                paddingTop: '24px', 
                borderTop: '1px solid var(--cor-border)',
                textAlign: 'center'
            }}>
                <p style={{ 
                    fontSize: '18px', 
                    lineHeight: '1.7', 
                    color: 'var(--cor-accent-primary)',
                    fontWeight: '600',
                    marginBottom: '16px'
                }}>
                    🚀 Pronto para começar?
                </p>
                <p style={{ 
                    fontSize: '16px', 
                    lineHeight: '1.7', 
                    color: 'var(--cor-texto-secondary)',
                    marginBottom: '8px'
                }}>
                    Clique em <strong>"💬 Chat Simples"</strong> na barra lateral para testar o chatbot 
                    com regras predefinidas, ou em <strong>"🤖 Chat GPT"</strong> para conversar com a 
                    inteligência artificial personalizada.
                </p>
                <p style={{ 
                    fontSize: '14px', 
                    color: 'var(--cor-texto-secondary)',
                    marginTop: '24px',
                    opacity: 0.7
                }}>
                    Desenvolvido com ❤️ usando React, Go e Groq AI
                </p>
            </section>
        </div>
    );
};

export default Documentation;