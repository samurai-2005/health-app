import React from 'react';
import { LocateFixed } from '../assets/icons';

const LocatorView = () => (
    <div className="p-4 pb-20 text-center">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">First-Aid & Emergency Locator</h2>
            <p className="text-gray-600 mb-6">
                Quickly find help when you need it most.
            </p>
            <div className="space-y-4">
                <a
                    href="https://www.google.com/maps/search/hospitals+near+me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
                >
                    Find Nearest Hospital
                </a>
                <a
                    href="https://www.google.com/maps/search/ambulance+services+near+me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 font-semibold text-blue-600 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                    Find Ambulance Services
                </a>
                <a
                    href="https://www.google.com/maps/search/first+aid+centers+near+me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full px-6 py-3 font-semibold text-blue-600 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                    Find First-Aid Centers
                </a>
            </div>
            <p className="text-sm text-gray-500 mt-6">
                * Links open in a new tab to ensure quick access.
            </p>
        </div>
    </div>
);

export default LocatorView;
