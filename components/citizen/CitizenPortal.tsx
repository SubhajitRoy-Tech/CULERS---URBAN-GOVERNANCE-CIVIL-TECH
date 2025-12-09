
import React, { useState } from 'react';
import HomePage from './HomePage';
import ReportingForm from './ReportingForm';
import TrackingPage from './TrackingPage';
import TransparencyPage from './TransparencyPage';

type CitizenView = 'home' | 'report' | 'track' | 'participate';

const CitizenHeader: React.FC<{ setView: (view: CitizenView) => void; activeView: CitizenView }> = ({ setView, activeView }) => {
    const navItemClass = (view: CitizenView) => 
        `cursor-pointer px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeView === view 
                ? 'bg-vibrant-teal text-white' 
                : 'text-gray-600 hover:bg-teal-50 hover:text-teal-700'
        }`;

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <h1 className="text-2xl font-bold text-teal-600 font-display">Civic Connect</h1>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <a onClick={() => setView('home')} className={navItemClass('home')}>Home</a>
                            <a onClick={() => setView('report')} className={navItemClass('report')}>Report</a>
                            <a onClick={() => setView('track')} className={navItemClass('track')}>Track</a>
                            <a onClick={() => setView('participate')} className={navItemClass('participate')}>Participate</a>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

const CitizenFooter: React.FC = () => (
    <footer className="bg-gray-50 border-t">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Your City. All rights reserved.</p>
            <p className="mt-1">CityFlow Command: Connecting Citizens and Government.</p>
        </div>
    </footer>
);


const CitizenPortal: React.FC = () => {
    const [view, setView] = useState<CitizenView>('home');

    const renderContent = () => {
        switch(view) {
            case 'report': return <ReportingForm setView={setView} />;
            case 'track': return <TrackingPage />;
            case 'participate': return <TransparencyPage />;
            case 'home':
            default:
                return <HomePage setView={setView} />;
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <CitizenHeader setView={setView} activeView={view} />
            <main>
                {renderContent()}
            </main>
            <CitizenFooter />
        </div>
    );
};

export default CitizenPortal;
