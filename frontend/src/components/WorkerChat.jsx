import React from 'react';
import ChatWindow from './ChatWindow';

const WorkerChat = ({ workerId, workerName, workerImage }) => {
  return (
    <div className="h-[600px] w-full animate-in fade-in zoom-in duration-700">
      <ChatWindow 
        targetId={workerId} 
        targetName={workerName} 
        targetImage={workerImage}
      />
    </div>
  );
};

export default WorkerChat;
