package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"

	"github.com/joho/godotenv"
	"github.com/rs/cors"
)

// Estruturas para requisição/resposta Groq (compatível com OpenAI)
type Message struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type GroqRequest struct {
	Model    string    `json:"model"`
	Messages []Message `json:"messages"`
}

type GroqResponse struct {
	Choices []struct {
		Message Message `json:"message"`
	} `json:"choices"`
	Error *struct {
		Message string `json:"message"`
		Type    string `json:"type"`
	} `json:"error"`
}

// Estrutura para requisição do frontend
type ChatRequest struct {
	Message string    `json:"message"`
	History []Message `json:"history"`
}

// Estrutura para resposta ao frontend
type ChatResponse struct {
	Response string `json:"response"`
	Error    string `json:"error,omitempty"`
}

var apiKey string

func main() {
	// Carrega variáveis de ambiente
	err := godotenv.Load()
	if err != nil {
		log.Println("⚠️  Aviso: arquivo .env não encontrado")
	}

	// Tenta carregar GROQ_API_KEY primeiro, depois OPENAI_API_KEY
	apiKey = os.Getenv("GROQ_API_KEY")
	if apiKey == "" {
		apiKey = os.Getenv("OPENAI_API_KEY")
	}

	if apiKey == "" {
		log.Fatal("❌ GROQ_API_KEY ou OPENAI_API_KEY não configurada no arquivo .env")
	}

	log.Printf("✅ API Key carregada (primeiros 10 chars): %s...\n", apiKey[:min(10, len(apiKey))])

	// Configura CORS
	mux := http.NewServeMux()
	mux.HandleFunc("/api/chat", handleChat)
	mux.HandleFunc("/health", handleHealth)

	handler := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:3000", "http://localhost:3001"},
		AllowedMethods:   []string{"GET", "POST", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type"},
		AllowCredentials: true,
	}).Handler(mux)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	fmt.Printf("\n🚀 Servidor rodando na porta %s\n", port)
	fmt.Printf("📡 Health check: http://localhost:%s/health\n", port)
	fmt.Printf("💬 Chat endpoint: http://localhost:%s/api/chat\n", port)
	fmt.Printf("🤖 Usando Groq API (llama-3.1-8b-instant)\n\n")

	log.Fatal(http.ListenAndServe(":"+port, handler))
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

func handleHealth(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func handleChat(w http.ResponseWriter, r *http.Request) {
	log.Printf("📨 Nova requisição: %s %s\n", r.Method, r.URL.Path)

	if r.Method != http.MethodPost {
		http.Error(w, "Método não permitido", http.StatusMethodNotAllowed)
		return
	}

	var req ChatRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		log.Printf("❌ Erro ao decodificar: %v\n", err)
		sendError(w, "Erro ao ler requisição", http.StatusBadRequest)
		return
	}

	log.Printf("💬 Mensagem: %s\n", req.Message)

	// Prepara mensagens com contexto
	messages := []Message{
		{
			Role: "system",
			Content: `Você é um assistente virtual da loja "Hello World". 
Suas funções:
1. Informar sobre produtos e catálogo
2. Suporte ao cliente
3. Questões financeiras
4. Informações de entrega (20 minutos)

Seja educado, objetivo e prestativo. Responda em português do Brasil.`,
		},
	}

	messages = append(messages, req.History...)
	messages = append(messages, Message{
		Role:    "user",
		Content: req.Message,
	})

	log.Println("🤖 Chamando Groq API...")

	response, err := callGroqAPI(messages)
	if err != nil {
		log.Printf("❌ Erro: %v\n", err)
		sendError(w, "Erro ao processar mensagem", http.StatusInternalServerError)
		return
	}

	log.Printf("✅ Resposta recebida\n")

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(ChatResponse{Response: response})
}

func callGroqAPI(messages []Message) (string, error) {
	reqBody := GroqRequest{
		Model:    "llama-3.1-8b-instant", // Modelo atual da Groq (gratuito e rápido)
		Messages: messages,
	}

	jsonData, err := json.Marshal(reqBody)
	if err != nil {
		return "", err
	}

	// Usa endpoint da Groq (compatível com OpenAI)
	req, err := http.NewRequest("POST", "https://api.groq.com/openai/v1/chat/completions", bytes.NewBuffer(jsonData))
	if err != nil {
		return "", err
	}

	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+apiKey)

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", err
	}

	if resp.StatusCode != http.StatusOK {
		log.Printf("❌ Erro API: %s\n", string(body))
		return "", fmt.Errorf("API erro %d: %s", resp.StatusCode, string(body))
	}

	var apiResp GroqResponse
	if err := json.Unmarshal(body, &apiResp); err != nil {
		return "", err
	}

	if apiResp.Error != nil {
		return "", fmt.Errorf("erro: %s", apiResp.Error.Message)
	}

	if len(apiResp.Choices) == 0 {
		return "", fmt.Errorf("nenhuma resposta")
	}

	return apiResp.Choices[0].Message.Content, nil
}

func sendError(w http.ResponseWriter, message string, status int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(ChatResponse{Error: message})
}
