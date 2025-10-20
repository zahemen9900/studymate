import React, { useState, useRef, useEffect } from 'react';
import { SendIcon, PlusCircleIcon } from './Icons';

interface ChatInputProps {
    onSendMessage: (text: string) => void;
    isLoading: boolean;
    hasStarted: boolean;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    fileCount: number;
    maxFiles: number;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, hasStarted, onFileChange, fileCount, maxFiles }) => {
    const [text, setText] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setText(e.target.value);
    };
    
    // Auto-resize textarea height
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            // Max height equivalent to roughly 5 lines + padding
            const maxHeight = 120; 
            textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
        }
    }, [text]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if ((text.trim() || fileCount > 0) && !isLoading) {
            onSendMessage(text);
            setText('');
        }
    };
    
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as unknown as React.FormEvent);
        }
    };

    return (
        <form 
            onSubmit={handleSubmit}
            className={`relative flex items-end space-x-2 p-2 rounded-2xl bg-surface/80 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/30
                transition-all duration-300 hover:border-primary-500/30 hover:shadow-primary-500/10 focus-within:border-primary-500/50 focus-within:shadow-primary-500/20
                ${hasStarted ? 'animate-slide-up' : 'animate-fade-in [animation-delay:0.1s]'}`}
        >
             <input
                type="file"
                ref={fileInputRef}
                onChange={onFileChange}
                multiple
                accept="image/png, image/jpeg, image/webp, application/pdf, text/plain"
                className="hidden"
            />
            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading || fileCount >= maxFiles}
                className="p-2 text-gray-400 hover:text-primary-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Attach files"
            >
                <PlusCircleIcon className="w-7 h-7" />
            </button>
            <textarea
                ref={textareaRef}
                value={text}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Message StudyMate..."
                disabled={isLoading}
                className="flex-1 py-3 px-3 bg-transparent resize-none border-none focus:outline-none focus:ring-0 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 overflow-y-auto"
                autoComplete="off"
                rows={1}
            />
            <button
                type="submit"
                disabled={isLoading || (!text.trim() && fileCount === 0)}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700 text-white transition-all duration-200 hover:from-primary-500 hover:to-primary-600 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/50 disabled:from-primary-800/50 disabled:to-primary-900/50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
                aria-label="Send message"
            >
                {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    <SendIcon className="w-5 h-5" />
                )}
            </button>
        </form>
    );
};

export default ChatInput;