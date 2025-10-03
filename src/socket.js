import { io } from 'socket.io-client';

export const socket = io('http://localhost:5000'); // or your deployed backend URL

socket.on('connect', () => {
  console.log('✅ Connected to Socket.IO server:', socket.id);
});
