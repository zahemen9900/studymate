import React, { useState, useEffect } from 'react';
import { BrainIcon } from './Icons';

interface LandingPageProps {
    onStart: () => void;
}

const TYPING_WORDS = [
    "Generate Flashcards.",
    "Ace Your Quizzes.",
    "Simplify Complex Topics.",
    "Understand Any Subject."
];
const TYPING_SPEED = 100;
const DELETING_SPEED = 50;
const DELAY_BETWEEN_WORDS = 1500;

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleTyping = () => {
            const currentWord = TYPING_WORDS[wordIndex];
            const updatedText = isDeleting
                ? currentWord.substring(0, text.length - 1)
                : currentWord.substring(0, text.length + 1);

            setText(updatedText);

            if (!isDeleting && updatedText === currentWord) {
                setTimeout(() => setIsDeleting(true), DELAY_BETWEEN_WORDS);
            } else if (isDeleting && updatedText === '') {
                setIsDeleting(false);
                setWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? DELETING_SPEED : TYPING_SPEED);

        return () => clearTimeout(timer);
    }, [text, isDeleting, wordIndex]);

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen font-sans bg-background text-gray-100 p-4 sm:p-6 md:p-8 overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-tr from-primary-500/30 to-purple-600/30 rounded-full blur-3xl animate-blob-animate" />
            <div className="absolute -top-20 -left-40 w-[400px] h-[400px] bg-gradient-to-br from-blue-500/20 to-primary-600/20 rounded-full blur-3xl animate-blob-animate [animation-delay:2s]" />
            <div className="absolute bottom-1/4 left-1/3 w-[350px] h-[350px] bg-gradient-to-tl from-purple-500/20 to-pink-600/20 rounded-full blur-3xl animate-blob-animate [animation-delay:4s]" />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-primary-950/20 to-[#431A6D]/30"></div>
            <div className="absolute inset-0 star-field"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90"></div>
            
            <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-30">
                 <div className="flex items-center gap-2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary-500/30 blur-xl rounded-full"></div>
                        <BrainIcon className="relative w-7 h-7 text-primary-400" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">StudyMate</span>
                </div>
                <button
                    onClick={onStart}
                    className="px-5 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm rounded-lg hover:bg-white/20 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                >
                    Get Started
                </button>
            </header>

            <main className="max-w-4xl w-full text-center z-30 animate-fade-in">
                <div className="flex justify-center items-center gap-4 mb-6">
                    <div className="inline-block px-4 py-2 border border-primary-400/30 bg-primary-500/10 backdrop-blur-sm rounded-full text-sm text-primary-300 shadow-lg shadow-primary-500/10">
                        <span className="inline-block w-2 h-2 bg-primary-400 rounded-full mr-2 animate-pulse"></span>
                        The Future of Personalized Learning
                    </div>
                </div>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter mb-2">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        AI-Powered Learning to
                    </span>
                </h1>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter mb-6 h-20 sm:h-24 md:h-28 relative">
                    <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-purple-400 blur-sm opacity-50"></span>
                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-300 to-purple-400 font-georgia italic border-r-4 border-primary-400 animate-pulse">
                        {text}
                    </span>
                </h1>
                
                <p className="max-w-2xl mx-auto mb-10 text-lg sm:text-xl text-gray-400 animate-slide-up [animation-delay:0.2s]">
                   StudyMate transforms complex topics into actionable insights. Explore difficult subjects with simple, powerful tools.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16 animate-slide-up [animation-delay:0.4s]">
                     <button
                        onClick={onStart}
                        className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold rounded-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/50"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative flex items-center gap-2">
                            Start Studying
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </span>
                    </button>
                    <button
                        className="px-8 py-4 bg-white/5 backdrop-blur-sm text-white font-bold rounded-lg border border-white/10 hover:bg-white/10 hover:border-white/20 focus:outline-none focus:ring-4 focus:ring-gray-500/50 transition-all duration-300"
                    >
                        Watch Demo
                    </button>
                </div>

                 <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 text-white animate-slide-up [animation-delay:0.6s]">
                    <div>
                        <p className="text-4xl font-bold">10K+</p>
                        <p className="text-sm text-gray-400">Concepts Explained</p>
                    </div>
                     <div>
                        <p className="text-4xl font-bold">50+</p>
                        <p className="text-sm text-gray-400">Subjects Covered</p>
                    </div>
                     <div>
                        <p className="text-4xl font-bold">24/7</p>
                        <p className="text-sm text-gray-400">Tutor Availability</p>
                    </div>
                </div>

            </main>
            <footer className="absolute bottom-6 text-center text-gray-500 text-sm z-30">
                <p>Your brain's new co-pilot.</p>
            </footer>
        </div>
    );
};

export default LandingPage;