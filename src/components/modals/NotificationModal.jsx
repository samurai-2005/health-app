import React from 'react';
import { X } from '../../assets/icons'; // Corrected path

const NotificationModal = ({ onClose }) => (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md text-center shadow-xl">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Notifications</h2>
            <p className="text-gray-600">You have no new notifications.</p>
            <button onClick={onClose} className="mt-6 text-gray-500 hover:text-gray-700 transition-colors">
                <X />
            </button>
        </div>
    </div>
);

export default NotificationModal;
