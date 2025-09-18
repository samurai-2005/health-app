import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Component Imports
import Header from './components/Header';
import Navigation from './components/Navigation';
import DashboardView from './components/DashboardView';
import ChatView from './components/ChatView';
import FitnessView from './components/FitnessView';
import LocatorView from './components/LocatorView';
import EmergencyModal from './components/modals/EmergencyModal';
import NotificationModal from './components/modals/NotificationModal';

const App = () => {
    const [view, setView] = useState('dashboard');
    const [showSosModal, setShowSosModal] = useState(false);
    const [showNotificationModal, setShowNotificationModal] = useState(false);

    const [firebaseReady, setFirebaseReady] = useState(false);
    const [db, setDb] = useState(null);
    const [userId, setUserId] = useState(null);

    useEffect(() => {
        const firebaseConfig = {
            // Replace with your actual Firebase config
            apiKey: "YOUR_API_KEY",
            authDomain: "YOUR_AUTH_DOMAIN",
            projectId: "YOUR_PROJECT_ID",
            storageBucket: "YOUR_STORAGE_BUCKET",
            messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
            appId: "YOUR_APP_ID"
        };
        
        try {
            const app = initializeApp(firebaseConfig);
            const auth = getAuth(app);
            const firestoreDb = getFirestore(app);
            setDb(firestoreDb);

            onAuthStateChanged(auth, async (user) => {
                if (user) {
                    setUserId(user.uid);
                    setFirebaseReady(true);
                } else {
                    await signInAnonymously(auth);
                }
            });
        } catch (error) {
            console.error("Firebase initialization failed:", error);
            console.log("Using local state as a fallback.");
            setFirebaseReady(false);
        }
    }, []);

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <DashboardView db={db} userId={userId} firebaseReady={firebaseReady} />;
            case 'chat':
                return <ChatView />;
            case 'fitness':
                return <FitnessView />;
            case 'locator':
                return <LocatorView />;
            default:
                return <DashboardView db={db} userId={userId} firebaseReady={firebaseReady} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans antialiased text-gray-800 flex flex-col">
            <Header
                onNotificationClick={() => setShowNotificationModal(true)}
                onSosClick={() => setShowSosModal(true)}
            />
            <main className="flex-grow">
                {renderView()}
            </main>
            <Navigation view={view} setView={setView} />
            {showSosModal && <EmergencyModal onClose={() => setShowSosModal(false)} />}
            {showNotificationModal && <NotificationModal onClose={() => setShowNotificationModal(false)} />}
        </div>
    );
};

export default App;
