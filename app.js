const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const socketio = require('socket.io');
const http = require('http');

const server = http.createServer(app);

const io = socketio(server);

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('New WS connection:', socket.id);

    socket.on('sendLocation', (location) => {
        console.log('Received location from', socket.id, location);
        io.emit('received-location', { socketId: socket.id, ...location });
    });

    socket.on('disconnect', (reason) => {
        io.emit('user-disconnected', { socketId: socket.id });
    });
});

app.get('/',(req,res) => { 
    res.render("index");
});

server.listen(port, () => console.log(`Server running on port ${port}`))
