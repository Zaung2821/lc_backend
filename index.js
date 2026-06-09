const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// Socket.io ကို လွတ်လပ်စွာ ချိတ်ဆက်ခွင့်ပေးရန် (CORS Config)
const io = new Server(server, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// User တစ်ယောက်ယောက် ချိတ်ဆက်မိတဲ့အခါ
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Flutter ဘက်က 'send_message' ဆိုတဲ့ Event နဲ့ စာပို့လာရင် ဖတ်ဖို့
    socket.on('send_message', (data) => {
        console.log("Message received:", data);
        
        // ရလာတဲ့ စာသားဒေတာကို ချိတ်ဆက်ထားတဲ့ အခြားသူများအားလုံးဆီ ပြန်ပို့ခြင်း (Broadcast)
        io.emit('receive_message', data);
    });

    // User က App ပိတ်လိုက်လို့ Connection ပြတ်တောက်သွားရင်
    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

// Server ကို Port 3000 မှာ ပွင့်ထားပါမယ်
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Chat Server is running on port ${PORT}`);
});