import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle } from 'lucide-react';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';
import ChatWindow from './ChatWindow';

const WorkerChatDashboard = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const { user, token } = useAuthStore();
  const currentUserId = user?.userId || user?._id;
  const { socket, onlineUsers } = useSocket();

  // Load conversations
  useEffect(() => {
    const loadConversations = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/chat/all', {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
          const data = await response.json();
          const allMessages = data.messages || [];

          const currentUserIdStr = String(currentUserId);
          const conversationsMap = {};
          allMessages.forEach(message => {
            const sId = String(message.senderId?._id || message.senderId);
            const rId = String(message.receiverId?._id || message.receiverId);

            const otherUser = sId === currentUserIdStr ? message.receiverId : message.senderId;
            if (!otherUser) return;

            const otherUserId = typeof otherUser === 'object' ? otherUser._id : otherUser;
            const otherUserName = typeof otherUser === 'object' ? otherUser.username : 'User';
            const otherUserImage = typeof otherUser === 'object' ? otherUser.profileImage : null;

            if (!conversationsMap[otherUserId]) {
              conversationsMap[otherUserId] = {
                userId: otherUserId,
                username: otherUserName,
                profileImage: otherUserImage,
                lastMessage: message.message,
                lastMessageTime: message.createdAt,
                unreadCount: 0
              };
            } else {
              if (new Date(message.createdAt) > new Date(conversationsMap[otherUserId].lastMessageTime)) {
                conversationsMap[otherUserId].lastMessage = message.message;
                conversationsMap[otherUserId].lastMessageTime = message.createdAt;
              }
            }
          });

          setConversations(Object.values(conversationsMap).sort((a, b) =>
            new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
          ));
        }
      } catch (error) {
        console.error('Error loading conversations:', error);
      }
    };

    if (currentUserId && token) {
      loadConversations();
    }
  }, [currentUserId, token]);

  // Update conversations list in real-time when new messages arrive
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message) => {
      const sId = String(message.senderId?._id || message.senderId);
      const rId = String(message.receiverId?._id || message.receiverId);
      const myId = String(currentUserId);

      const otherUser = sId === myId ? message.receiverId : message.senderId;
      if (!otherUser) return;

      const otherUserId = String(otherUser?._id || otherUser);
      const otherUserName = otherUser?.username || 'User';
      const otherUserImage = otherUser?.profileImage || null;

      setConversations(prev => {
        const existing = prev.find(c => String(c.userId) === otherUserId);
        const updated = existing
          ? { 
              ...existing, 
              lastMessage: message.message, 
              lastMessageTime: message.createdAt,
              unreadCount: (rId === myId && (!selectedConversation || String(selectedConversation.userId) !== otherUserId)) 
                ? (existing.unreadCount || 0) + 1 
                : (existing.unreadCount || 0)
            }
          : { 
              userId: otherUserId, 
              username: otherUserName, 
              profileImage: otherUserImage,
              lastMessage: message.message, 
              lastMessageTime: message.createdAt, 
              unreadCount: (rId === currentUserId) ? 1 : 0 
            };

        const filtered = prev.filter(c => c.userId !== otherUserId);
        return [updated, ...filtered];
      });
    };

    socket.on('message:receive', handleNewMessage);
    socket.on('message:sent', handleNewMessage);
    
    return () => {
      socket.off('message:receive', handleNewMessage);
      socket.off('message:sent', handleNewMessage);
    };
  }, [socket, selectedConversation, currentUserId]);

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full animate-in fade-in duration-700">
      {/* Conversations List */}
      <Card className="lg:col-span-1 border-none shadow-xl rounded-[2.5rem] overflow-hidden flex flex-col bg-white/80 backdrop-blur-xl">
        <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100">
          <CardTitle className="text-xl font-black font-heading flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <MessageCircle className="h-5 w-5" />
            </div>
            Communications
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
          {conversations.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-40 py-20 text-center">
              <MessageCircle className="h-12 w-12" />
              <p className="font-black text-[10px] uppercase tracking-[0.3em]">No Active Channels</p>
            </div>
          ) : (
            conversations.map((conv) => {
              const isActive = selectedConversation?.userId === conv.userId;
              const isOnline = onlineUsers.includes(conv.userId);
              return (
                <div
                  key={conv.userId}
                  onClick={() => {
                    setSelectedConversation(conv);
                    setConversations(prev => prev.map(c => 
                        c.userId === conv.userId ? { ...c, unreadCount: 0 } : c
                    ));
                  }}
                  className={`p-4 rounded-3xl cursor-pointer transition-all border-2 group ${isActive
                    ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20 scale-[1.02]'
                    : 'bg-white border-slate-50 hover:border-primary/20 hover:bg-slate-50'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black ${isActive ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                          {conv.username.charAt(0)}
                        </div>
                        {isOnline && (
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 rounded-full ${isActive ? 'bg-white border-primary' : 'bg-success border-white'}`} />
                        )}
                      </div>
                      <div className="overflow-hidden">
                        <p className={`font-black tracking-tight truncate ${isActive ? 'text-white' : 'text-slate-900'}`}>{conv.username}</p>
                        <p className={`text-[10px] truncate ${isActive ? 'text-white/70' : 'text-slate-400 font-bold uppercase tracking-widest'}`}>{conv.lastMessage}</p>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1.5">
                      <p className={`text-[9px] font-black uppercase tracking-widest ${isActive ? 'text-white/60' : 'text-slate-400'}`}>{formatTime(conv.lastMessageTime)}</p>
                      {conv.unreadCount > 0 && !isActive && (
                        <Badge className="bg-primary text-white text-[10px] font-black h-5 w-5 rounded-full p-0 flex items-center justify-center">
                          {conv.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Chat Area */}
      <div className="lg:col-span-2 h-full min-h-[500px]">
        {selectedConversation ? (
          <ChatWindow 
            targetId={selectedConversation.userId}
            targetName={selectedConversation.username}
            targetImage={selectedConversation.profileImage}
          />
        ) : (
          <Card className="h-full border-none shadow-2xl rounded-[2.5rem] overflow-hidden flex flex-col bg-white/50 backdrop-blur-xl border border-white/20">
            <CardContent className="flex items-center justify-center h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:40px_40px]">
              <div className="text-center space-y-6 opacity-30 group">
                <div className="w-24 h-24 bg-white/80 rounded-[3rem] mx-auto flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-xl">
                  <MessageCircle className="h-10 w-10 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-black font-heading tracking-tight text-slate-900">Decryption Terminal</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] mt-3">Select intelligence stream to view briefing</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default WorkerChatDashboard;
