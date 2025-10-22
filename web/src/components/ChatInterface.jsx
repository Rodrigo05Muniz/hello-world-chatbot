import React, { useState, useRef, useEffect } from 'react';
import { processarMensagem, MENSAGENS, ESTADOS } from '../utils/chatbot';
import '../styles/chat.css';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { text: MENSAGENS.BOAS_VINDAS, sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [conversationState, setConversationState] = useState(ESTADOS.AGUARDANDO_OPCAO);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (inputValue.trim()) {
            // Adiciona mensagem do usuário
            const newMessages = [...messages, { text: inputValue, sender: 'user' }];
            setMessages(newMessages);

            // Processa a resposta
            setTimeout(() => {
                const { resposta, novoEstado } = processarMensagem(inputValue, conversationState);
                setMessages(prev => [...prev, { text: resposta, sender: 'bot' }]);
                setConversationState(novoEstado);
            }, 800);

            setInputValue('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="chat-container">
            <div className="chat-messages">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`message-wrapper ${msg.sender}`}
                    >
                        <div className={`message-bubble ${msg.sender}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
                <div className="chat-input-container">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Digite sua mensagem..."
                        className="chat-input"
                    />
                    <button
                        onClick={handleSend}
                        className="chat-send-button"
                    >
                        Enviar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;