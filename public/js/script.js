  const socket = io();

  if (navigator.geolocation) {
    navigator.geolocation.watchPosition((position) => {
      const { latitude, longitude } = position.coords;
      socket.emit('sendLocation', { latitude, longitude });
    }, (error) => {
      console.log(error);
    }, {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000,
    });
  }

 const map = L.map('map').setView([0, 0], 2);
 
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: "Devansh"
}).addTo(map);

const marker = {}
socket.on('received-location', (location) => { 
    const { socketId, latitude, longitude } = location;
    map.setView([latitude, longitude], 30);

    if (marker[socketId]) {
        marker[socketId].setLatLng([latitude, longitude]);
    } else {
        marker[socketId] = L.marker([latitude, longitude]).addTo(map);
    }
    socket.on('user-disconnected', (data) => {
        if (marker[socketId]) {
            map.removeLayer(marker[socketId]);
            delete marker[socketId];
        }
    });
});