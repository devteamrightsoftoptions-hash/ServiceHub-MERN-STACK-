import React from 'react';
import WorkerChatDashboard from '@/components/WorkerChatDashboard';

const WorkerChatPage = () => {
    return (
        <div className="max-w-7xl mx-auto py-8 px-4 h-full">
            <div className="mb-8">
                <h1 className="text-3xl font-black font-heading tracking-tight text-slate-900 leading-none">Management Console</h1>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mt-3">Secure Communication Hub & Client Briefings</p>
            </div>
            
            <div className="h-[calc(100vh-250px)]">
                <WorkerChatDashboard />
            </div>
        </div>
    );
};

export default WorkerChatPage;
