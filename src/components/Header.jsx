import React from 'react';
import { BellRing } from '../assets/icons';

const Header = ({ onNotificationClick, onSosClick }) => (
    <header className="p-4 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm flex justify-between items-center rounded-b-xl">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">Health AI</h1>
        <div className="flex gap-4 items-center">
            <button
                onClick={onNotificationClick}
                className="p-2 md:p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-full transition-colors duration-200 shadow-md"
            >
                <BellRing />
            </button>
            <button
                onClick={onSosClick}
                className="px-4 py-2 text-sm md:text-base font-bold text-white bg-red-600 hover:bg-red-700 rounded-full shadow-md transition-colors duration-200"
            >
                SOS
            </button>
        </div>
    </header>
);

export default Header;
