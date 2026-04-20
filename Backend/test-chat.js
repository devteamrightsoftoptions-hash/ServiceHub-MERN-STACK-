const mongoose = require('mongoose');
const Chat = require('./models/chatModel.js');

mongoose.connect('mongodb://localhost:27017/servicehub')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Check if there are any chat messages
      const messages = await Chat.find({});
      console.log('Total messages:', messages.length);
      
      if (messages.length > 0) {
        console.log('Sample messages:');
        messages.slice(0, 3).forEach((msg, index) => {
          console.log(`${index + 1}. From: ${msg.senderId} To: ${msg.receiverId} Message: "${msg.message}" Created: ${msg.createdAt}`);
        });
      } else {
        console.log('No messages found in database');
        
        // Create a test message
        console.log('Creating test message...');
        const testMessage = await Chat.create({
          senderId: new mongoose.Types.ObjectId(), // Test sender ID
          receiverId: new mongoose.Types.ObjectId(), // Test receiver ID
          message: "Hello, this is a test message!"
        });
        console.log('Test message created:', testMessage);
      }
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      mongoose.connection.close();
    }
  })
  .catch(err => console.error('MongoDB connection error:', err));
