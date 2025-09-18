import React, { useState, useEffect } from 'react';
import { onSnapshot, collection, addDoc, doc, deleteDoc } from 'firebase/firestore';
import { BellRing, Plus, Trash2 } from '../assets/icons';

const DashboardView = ({ db, userId, firebaseReady }) => {
    const [reminders, setReminders] = useState([]);
    const [newReminder, setNewReminder] = useState('');

    useEffect(() => {
        if (!firebaseReady || !userId || !db) return;
        
        const remindersRef = collection(db, `artifacts/default-app-id/users/${userId}/reminders`);

        const unsubscribe = onSnapshot(remindersRef, (snapshot) => {
            const fetchedReminders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setReminders(fetchedReminders);
        }, (error) => {
            console.error("Failed to fetch reminders:", error);
        });

        return () => unsubscribe();
    }, [firebaseReady, userId, db]);


    const handleAddReminder = async (e) => {
        e.preventDefault();
        if (!newReminder.trim() || !firebaseReady) return;

        try {
            const remindersRef = collection(db, `artifacts/default-app-id/users/${userId}/reminders`);
            await addDoc(remindersRef, {
                text: newReminder,
                createdAt: new Date()
            });
            setNewReminder('');
        } catch (error) {
            console.error("Error adding reminder:", error);
        }
    };

    const handleDeleteReminder = async (id) => {
        if (!firebaseReady) return;
        try {
            const remindersRef = doc(db, `artifacts/default-app-id/users/${userId}/reminders`, id);
            await deleteDoc(remindersRef);
        } catch (error) {
            console.error("Error deleting reminder:", error);
        }
    };

    return (
        <div className="p-4 pb-20">
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg mb-6">
                <h2 className="text-xl font-bold mb-2">Welcome!</h2>
                <p className="opacity-90">Your personal health assistant is here to help.</p>
                {userId && (
                    <p className="mt-4 text-xs opacity-70 break-all">
                        User ID: {userId}
                    </p>
                )}
            </div>

            <section className="bg-white p-6 rounded-2xl shadow-lg mb-6">
                <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <BellRing /> Upcoming Reminders
                </h2>
                <div className="space-y-4">
                    {reminders.length > 0 ? (
                        reminders.map((reminder) => (
                            <div key={reminder.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl shadow-sm">
                                <span className="text-gray-700">{reminder.text}</span>
                                <button
                                    onClick={() => handleDeleteReminder(reminder.id)}
                                    className="p-1 text-red-500 hover:text-red-700 transition-colors"
                                >
                                    <Trash2 />
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-center">No reminders set. Add one below!</p>
                    )}
                </div>
                <form onSubmit={handleAddReminder} className="mt-4 flex gap-2">
                    <input
                        type="text"
                        value={newReminder}
                        onChange={(e) => setNewReminder(e.target.value)}
                        placeholder="E.g., Take medication at 8 AM"
                        className="flex-grow p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <button
                        type="submit"
                        className="p-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus />
                    </button>
                </form>
            </section>
        </div>
    );
};

export default DashboardView;
