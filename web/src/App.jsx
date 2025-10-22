import React, { useState } from 'react';
import Sidebar from './components/sidebar';
import Documentation from './components/Documentation';
import ChatInterface from './components/ChatInterface';
import ChatGPTInterface from './components/ChatGPTInterface';
import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Documentation />;
            case 'chat':
                return <ChatInterface />;
            case 'chatgpt':
                return <ChatGPTInterface />;
            default:
                return <Documentation />;
        }
    };

    return (
        <div className="app-container">
            <Sidebar 
                currentPage={currentPage}
                onNavigate={setCurrentPage}
            />
            <div className="main-content">
                {renderPage()}
            </div>
        </div>
    );
}

export default App;