import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import ChatWindow from '@/components/ChatWindow';

const UserChat = () => {
    const { id: receiverId } = useParams();
    const navigate = useNavigate();
    const { token } = useAuthStore();
    const [receiverInfo, setReceiverInfo] = useState(null);
    const [targetUserId, setTargetUserId] = useState(null);

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchReceiverInfo = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/worker/public/${receiverId}`);
                const data = await response.json();
                if (data.success) {
                    setReceiverInfo(data.data.worker);
                    const workerUserId = data.data.worker.user?._id || data.data.worker.user;
                    if (workerUserId) {
                        setTargetUserId(String(workerUserId));
                    }
                }
            } catch (error) {
                console.error('Error fetching receiver info:', error);
            }
        };

        fetchReceiverInfo();
    }, [receiverId, token, navigate]);

    if (!targetUserId) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Negotiating Secure Tunnel...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col p-4">
            <div className="mb-6 flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => navigate(-1)}
                    className="h-10 w-10 rounded-xl bg-white shadow-sm border border-slate-100 hover:bg-slate-50 transition-all"
                >
                    <ArrowLeft className="h-4 w-4 text-slate-600" />
                </Button>
                <div>
                  <h1 className="text-xl font-black font-heading tracking-tight text-slate-900 leading-none">Operational Briefing</h1>
                  <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1">Authorized Channel • Local Time: {new Date().toLocaleTimeString()}</p>
                </div>
            </div>

            <div className="flex-1">
                <ChatWindow 
                    targetId={targetUserId} 
                    targetName={receiverInfo?.name || receiverInfo?.username || 'Technical Asset'} 
                    targetImage={receiverInfo?.profileImage}
                />
            </div>
        </div>
    );
};

export default UserChat;
