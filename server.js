require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api/auth',        require('./routes/auth'));
app.use('/api/roles',       require('./routes/role'));
app.use('/api/permissions', require('./routes/permission'));

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server on port ${process.env.PORT || 5000}`)
    );
  })
  .catch(err => console.error('DB Error:', err));
  app.use('/api/permissions', require('./routes/permission'));