import React from 'react';
import { Syringe, MessageCircle, Dumbbell, LocateFixed } from '../assets/icons';

const Navigation = ({ view, setView }) => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 rounded-t-xl">
        <div className="grid grid-cols-4 gap-1 p-2">
            <button
                onClick={() => setView('dashboard')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors ${view === 'dashboard' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                <Syringe />
                <span className="text-xs mt-1">Dashboard</span>
            </button>
            <button
                onClick={() => setView('chat')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors ${view === 'chat' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                <MessageCircle />
                <span className="text-xs mt-1">AI Chat</span>
            </button>
            <button
                onClick={() => setView('fitness')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors ${view === 'fitness' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                <Dumbbell />
                <span className="text-xs mt-1">Fitness</span>
            </button>
            <button
                onClick={() => setView('locator')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors ${view === 'locator' ? 'bg-blue-100 text-blue-600' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                <LocateFixed />
                <span className="text-xs mt-1">Locator</span>
            </button>
        </div>
    </nav>
);

export default Navigation;
