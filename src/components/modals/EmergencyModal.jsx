import React from 'react';
import { X } from '../../assets/icons'; // Corrected path

const EmergencyModal = ({ onClose }) => (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-sm text-center shadow-xl">
            <h2 className="text-xl font-bold text-red-600 mb-4">EMERGENCY SERVICES</h2>
            <p className="text-gray-700 mb-6">
                Please use one of the following options to get immediate help.
            </p>
            <div className="space-y-4">
                <a
                    href="tel:911"
                    className="block w-full px-6 py-3 font-semibold text-white bg-red-600 rounded-xl hover:bg-red-700 transition-colors"
                >
                    Call Ambulance (911)
                </a>
                <a
                    href="https://www.google.com/maps/search/hospitals+near+me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 font-semibold text-red-600 bg-red-50 rounded-xl border border-red-200 hover:bg-red-100 transition-colors"
                >
                    Find Nearest Hospital
                </a>
            </div>
            <button onClick={onClose} className="mt-6 text-gray-500 hover:text-gray-700 transition-colors">
                <X />
            </button>
        </div>
    </div>
);

export default EmergencyModal;
