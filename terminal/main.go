package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

// Constantes para as mensagens do bot
const (
	mensagemBoasVindas       = "Bom dia bem vindo a nossa loja como posso lhe ajudar hoje?\n1- Atendimento\n2- Produtos\n3- Financeiro"
	mensagemAtendimento      = "Entendido! Estamos lhe redirecionando ao nossa equipe de atendimento ao cliente! E já retornamos com uma resposta dentro de 5 minutos!"
	mensagemProdutos         = "Aqui está o catálogo de produtos da loja, pode fazer o pedido online e nós enviaremos e chegaremos na sua casa dentro de 20 minutos."
	mensagemPedidoConfirmado = "Ok! Nossa equipe já está preparando seu produto a pronta entrega!"
	mensagemFinanceiro       = "A equipe Hello World agradece o contato, como podemos ajudá-lo?"
	mensagemOpcaoInvalida    = "Infelizmente não temos esta opção no momento, tente novamente ou digite sair para encerrar o atendimento"
	mensagemDespedida        = "Atendimento encerrado. Obrigado por entrar em contato!"
)

// Estados possíveis da conversa
type EstadoConversa string

const (
	EstadoInicial          EstadoConversa = "inicial"
	EstadoAguardandoOpcao  EstadoConversa = "aguardando_opcao"
	EstadoAguardandoPedido EstadoConversa = "aguardando_pedido"
)

func main() {
	// Scanner para ler input do usuário
	reader := bufio.NewScanner(os.Stdin)

	// Estado atual da conversa
	estadoAtual := EstadoInicial

	// Mensagem de boas-vindas inicial
	fmt.Println("\n╔════════════════════════════════════════════╗")
	fmt.Println("║     CHATBOT HELLO WORLD - WHATSAPP         ║")
	fmt.Println("╚════════════════════════════════════════════╝\n")

	// Loop principal do chatbot
	for {
		var respostaBot string

		// Se está no estado inicial, mostra o menu automaticamente
		if estadoAtual == EstadoInicial {
			fmt.Println("🤖 Bot:", mensagemBoasVindas)
			estadoAtual = EstadoAguardandoOpcao
		}

		// Lê a mensagem do usuário
		fmt.Print("\n👤 Você: ")
		if !reader.Scan() {
			break
		}

		mensagemUsuario := strings.TrimSpace(reader.Text())

		// Verifica se o usuário quer sair
		if strings.ToLower(mensagemUsuario) == "sair" {
			fmt.Println("\n🤖 Bot:", mensagemDespedida)
			fmt.Println("\n╔════════════════════════════════════════════╗")
			fmt.Println("║          Sessão Encerrada                  ║")
			fmt.Println("╚════════════════════════════════════════════╝")
			break
		}

		// Processa a mensagem de acordo com o estado
		switch estadoAtual {
		case EstadoAguardandoOpcao:
			switch mensagemUsuario {
			case "1":
				respostaBot = mensagemAtendimento
				estadoAtual = EstadoInicial
			case "2":
				respostaBot = mensagemProdutos
				estadoAtual = EstadoAguardandoPedido
			case "3":
				respostaBot = mensagemFinanceiro
				estadoAtual = EstadoInicial
			default:
				respostaBot = mensagemOpcaoInvalida + "\n\n" + mensagemBoasVindas
				estadoAtual = EstadoAguardandoOpcao
			}

		case EstadoAguardandoPedido:
			respostaBot = mensagemPedidoConfirmado
			estadoAtual = EstadoInicial
		}

		// Exibe a resposta do bot
		fmt.Println("\n🤖 Bot:", respostaBot)
		fmt.Println("\n" + strings.Repeat("-", 50))
	}

	// Verifica se houve erro na leitura
	if err := reader.Err(); err != nil {
		fmt.Fprintf(os.Stderr, "Erro ao ler input: %v\n", err)
		os.Exit(1)
	}
}
