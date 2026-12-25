document.getElementById('js').textContent = 'actif';
document.getElementById('proto').textContent = location.protocol === 'https:' ? 'HTTPS' : 'HTTP';
document.getElementById('time').textContent = new Date().toLocaleTimeString('fr-FR');
