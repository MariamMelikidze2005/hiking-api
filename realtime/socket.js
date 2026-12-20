const mongoose = require('mongoose');
const { Server } = require('socket.io');

let io = null;

function startSocket(server, sessionMiddleware) {
  io = new Server(server);

  io.engine.use(sessionMiddleware);

  io.on('connection', (socket) => {
    const session = socket.request.session;

    if (session && session.user) {
      socket.join('user:' + session.user.id);
    }

    socket.on('watch-hike', (hikeId) => {
      if (typeof hikeId === 'string' && mongoose.isValidObjectId(hikeId)) {
        socket.join('hike:' + hikeId);
      }
    });
  });

  console.log('WebSocket is ready');
}
function sendHikeUpdate(hike) {
  if (!io) {
    return;
  }
  io.to('hike:' + hike._id.toString()).emit('hike-updated', {
    hikeId: hike._id.toString(),
    participants: hike.participants.length,
    maxPeople: hike.maxPeople,
  });
}
function notifyUser(userId, message) {
  if (!io) {
    return;
  }
  io.to('user:' + userId.toString()).emit('notification', { message: message });
}
module.exports = { startSocket, sendHikeUpdate, notifyUser };