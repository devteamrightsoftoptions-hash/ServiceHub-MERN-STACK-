import React from 'react';
import WorkerChatDashboard from '@/components/WorkerChatDashboard';

const UserChatDashboard = () => {
    return (
        <div className="max-w-7xl mx-auto py-4 h-full space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-1">
                    <h1 className="text-3xl font-black font-heading tracking-tight text-slate-900 leading-none">Message Center</h1>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-3">Chat with your professionals and get updates</p>
                </div>
            </div>
            
            <div className="h-[calc(100vh-250px)]">
                <WorkerChatDashboard />
            </div>
        </div>
    );
};

export default UserChatDashboard;
