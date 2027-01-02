self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('xarX',{body:'Yeni mesajın var ❄️',icon:'icon.png'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('Wisa.html'))});
