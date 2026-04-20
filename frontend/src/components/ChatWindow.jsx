import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, MessageCircle, User, Clock, CheckCheck, Loader2, Info } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const ChatWindow = ({ targetId, targetName, targetImage }) => {
  const { socket, connected, onlineUsers, userId: currentUserId } = useSocket();
  const { token } = useAuthStore();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const isTargetOnline = onlineUsers.includes(targetId);

  // Fetch history when target changes
  useEffect(() => {
    if (!targetId || !token) return;

    const fetchHistory = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/chat/${targetId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.success) {
          setMessages(data.messages || []);
        }
      } catch (error) {
        console.error('Failed to fetch chat history:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, [targetId, token]);

  // Handle incoming messages and typing signals
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (msg) => {
      // Robust ID extraction and comparison
      const msgSenderId = String(msg.senderId?._id || msg.senderId);
      const msgReceiverId = String(msg.receiverId?._id || msg.receiverId);
      const currentTargetId = String(targetId);

      // Only add message if it's from/to the current target
      if (msgSenderId === currentTargetId || msgReceiverId === currentTargetId) {
        setMessages((prev) => {
          // Prevent duplicates
          const isDuplicate = prev.some(m => String(m._id) === String(msg._id));
          if (isDuplicate) return prev;
          return [...prev, msg];
        });
      }
    };

    const handleTyping = (data) => {
      if (String(data.userId) === String(targetId)) {
        setIsTyping(data.isTyping);
      }
    };

    socket.on('message:receive', handleNewMessage);
    socket.on('message:sent', handleNewMessage);
    socket.on('user:typing', handleTyping);

    return () => {
      socket.off('message:receive', handleNewMessage);
      socket.off('message:sent', handleNewMessage);
      socket.off('user:typing', handleTyping);
    };
  }, [socket, targetId]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      const scrollArea = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollArea) {
        scrollArea.scrollTop = scrollArea.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || !connected) return;

    socket.emit('message:send', {
      receiverId: targetId,
      message: inputMessage.trim()
    });

    setInputMessage('');
    socket.emit('typing:stop', targetId);
  };

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
    
    if (socket && connected) {
      socket.emit('typing:start', targetId);
      
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing:stop', targetId);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-xl rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl">
      {/* Header */}
      <div className="p-6 bg-white/80 border-b border-white/20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="w-12 h-12 border-2 border-primary/10">
              <AvatarImage src={targetImage} />
              <AvatarFallback className="bg-primary/10 text-primary font-black">
                {targetName?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            {isTargetOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success border-2 border-white rounded-full" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-black tracking-tight text-slate-900 leading-none">{targetName}</h3>
            <p className={`text-[10px] font-bold uppercase tracking-widest mt-1.5 flex items-center gap-1.5 ${isTargetOnline ? 'text-success' : 'text-slate-400'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isTargetOnline ? 'bg-success animate-pulse' : 'bg-slate-300'}`} />
              {isTargetOnline ? 'Live Connection' : 'Signal Backup'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
           <Button variant="ghost" size="icon" className="rounded-xl text-slate-400 hover:bg-slate-100">
             <Info className="w-5 h-5" />
           </Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-6" ref={scrollRef}>
        <div className="space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-50">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-[10px] font-black uppercase tracking-widest">Hydrating History...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-20">
              <MessageCircle className="w-12 h-12" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Transmission Records</p>
            </div>
          ) : (
            messages.map((msg, idx) => {
              const msgSenderId = String(msg.senderId?._id || msg.senderId);
              const isMe = msgSenderId === String(currentUserId);
              return (
                <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`max-w-[80%] space-y-1.5 ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className={`px-5 py-3 rounded-3xl text-sm font-medium shadow-sm ${
                      isMe 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-slate-900 border border-slate-100 rounded-tl-none'
                    }`}>
                      {msg.message}
                    </div>
                    <div className="flex items-center gap-2 px-2">
                       <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">
                         {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </span>
                       {isMe && <CheckCheck className="w-3 h-3 text-primary opacity-50" />}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          
          {isTyping && (
             <div className="flex justify-start animate-in fade-in slide-in-from-left-2 duration-300">
                <div className="bg-white border border-slate-100 px-4 py-2 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                   <div className="flex gap-1">
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-1 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                   </div>
                   <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 italic">User Encoding...</span>
                </div>
             </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-6 bg-white/80 border-t border-white/20">
        <form onSubmit={handleSend} className="flex gap-3 relative">
          <Input
            value={inputMessage}
            onChange={handleInputChange}
            placeholder="Terminate with Return or click Send..."
            className="h-14 pl-6 pr-16 bg-white border-slate-200 rounded-2xl shadow-inner focus:ring-primary/20 transition-all font-medium"
            disabled={!connected}
          />
          <Button
            type="submit"
            disabled={!inputMessage.trim() || !connected}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-primary text-white shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
        {!connected && (
          <p className="text-[8px] font-black text-destructive uppercase tracking-[0.2em] mt-3 ml-2 flex items-center gap-2">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
             </span>
             Encryption Tunnel Disconnected - Re-establishing Link...
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatWindow;
