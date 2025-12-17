const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const SECRET_CODE = "open-sesame"; // Секретное слово

app.use(express.static(__dirname)); // Раздает файлы из папки

io.on('connection', (socket) => {
    // Слушаем событие входа в чат
    socket.on('auth', (code) => {
        if (code === SECRET_CODE) {
            socket.join('secret-room');
            socket.emit('auth-success');
        }
    });

    // Слушаем новые сообщения
    socket.on('new-message', (data) => {
        // Пересылаем сообщение всем, кто в секретной комнате
        io.to('secret-room').emit('broadcast-message', data);
    });
});

http.listen(3000, () => {
    console.log('Сайт запущен: http://localhost:3000');
});