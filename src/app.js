function addition(a, b) {
  return a + b;
}

function multiplication(a, b) {
  return a * b;
}

// Fonction API Express (pour extension future)
function createApp() {
  const express = require('express');
  const app = express();
  
  app.get('/', (req, res) => {
    res.json({ message: 'API DevOps fonctionnelle!' });
  });
  
  return app;
}

module.exports = { addition, multiplication, createApp };