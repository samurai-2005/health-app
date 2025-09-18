import React from 'react';

const FitnessView = () => (
    <div className="p-4 pb-20">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Personalized Fitness Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-bold mb-2 text-gray-700">Daily Activity</h3>
                <p className="text-gray-500">
                    <span className="text-3xl font-bold text-blue-600">8,500</span>
                    <span className="text-sm">/10,000 steps</span>
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-lg font-bold mb-2 text-gray-700">Calories Burned</h3>
                <p className="text-gray-500">
                    <span className="text-3xl font-bold text-blue-600">650</span>
                    <span className="text-sm">/800 kcal</span>
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '80%' }}></div>
                </div>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Your Diet Plan</h3>
            <div className="space-y-4 text-gray-600">
                <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                    <p className="font-semibold">Breakfast:</p>
                    <p>Oatmeal with berries and a handful of almonds.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                    <p className="font-semibold">Lunch:</p>
                    <p>Grilled chicken salad with mixed greens and a light vinaigrette.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl shadow-sm">
                    <p className="font-semibold">Dinner:</p>
                    <p>Baked salmon with roasted broccoli and quinoa.</p>
                </div>
            </div>
        </div>
        <p className="text-sm text-gray-400 mt-6 text-center">
            * For personalized plans, use the AI Chat feature.
        </p>
    </div>
);

export default FitnessView;
