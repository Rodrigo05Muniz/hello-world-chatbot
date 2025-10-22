// Estados da conversa
export const ESTADOS = {
    INICIAL: 'initial',
    AGUARDANDO_OPCAO: 'awaiting_option',
    AGUARDANDO_PEDIDO: 'awaiting_product_order'
};

// Mensagens do bot
export const MENSAGENS = {
    BOAS_VINDAS: 'Bom dia bem vindo a nossa loja como posso lhe ajudar hoje?\n1- Atendimento\n2- Produtos\n3- Financeiro',
    ATENDIMENTO: 'Entendido! Estamos lhe redirecionando ao nossa equipe de atendimento ao cliente! E já retornamos com uma resposta dentro de 5 minutos!',
    PRODUTOS: 'Aqui está o catálogo de produtos da loja, pode fazer o pedido online e nós enviaremos e chegaremos na sua casa dentro de 20 minutos.',
    PEDIDO_CONFIRMADO: 'Ok! Nossa equipe já está preparando seu produto a pronta entrega!',
    FINANCEIRO: 'A equipe Hello World agradece o contato, como podemos ajudá-lo?',
    OPCAO_INVALIDA: 'Infelizmente não temos esta opção no momento, tente novamente ou digite sair para encerrar o atendimento.\n\nBom dia bem vindo a nossa loja como posso lhe ajudar hoje?\n1- Atendimento\n2- Produtos\n3- Financeiro',
    DESPEDIDA: 'Atendimento encerrado. Obrigado por entrar em contato!'
};

// Processa a mensagem do usuário e retorna resposta e novo estado
export const processarMensagem = (mensagem, estadoAtual) => {
    const msg = mensagem.trim();
    
    // Verifica se quer sair
    if (msg.toLowerCase() === 'sair') {
        return {
            resposta: MENSAGENS.DESPEDIDA,
            novoEstado: ESTADOS.INICIAL
        };
    }
    
    // Processa baseado no estado
    if (estadoAtual === ESTADOS.INICIAL || estadoAtual === ESTADOS.AGUARDANDO_OPCAO) {
        if (msg === '1') {
            return {
                resposta: MENSAGENS.ATENDIMENTO,
                novoEstado: ESTADOS.INICIAL
            };
        } else if (msg === '2') {
            return {
                resposta: MENSAGENS.PRODUTOS,
                novoEstado: ESTADOS.AGUARDANDO_PEDIDO
            };
        } else if (msg === '3') {
            return {
                resposta: MENSAGENS.FINANCEIRO,
                novoEstado: ESTADOS.INICIAL
            };
        } else {
            return {
                resposta: MENSAGENS.OPCAO_INVALIDA,
                novoEstado: ESTADOS.AGUARDANDO_OPCAO
            };
        }
    } else if (estadoAtual === ESTADOS.AGUARDANDO_PEDIDO) {
        return {
            resposta: MENSAGENS.PEDIDO_CONFIRMADO,
            novoEstado: ESTADOS.INICIAL
        };
    }
    
    // Caso padrão
    return {
        resposta: MENSAGENS.BOAS_VINDAS,
        novoEstado: ESTADOS.AGUARDANDO_OPCAO
    };
};