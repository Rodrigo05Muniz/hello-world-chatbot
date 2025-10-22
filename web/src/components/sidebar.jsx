import React from 'react';
import '../styles/sidebar.css';

const Sidebar = ({ currentPage, onNavigate }) => {
    return (
        <div className="sidebar">
            <button
                className={`sidebar-button ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => onNavigate('home')}
            >
                📖 Documentação
            </button>
            <button
                className={`sidebar-button ${currentPage === 'chat' ? 'active' : ''}`}
                onClick={() => onNavigate('chat')}
            >
                💬 Chat Simples
            </button>
            <button
                className={`sidebar-button ${currentPage === 'chatgpt' ? 'active' : ''}`}
                onClick={() => onNavigate('chatgpt')}
            >
                🤖 Chat GPT
            </button>
        </div>
    );
};

export default Sidebar;