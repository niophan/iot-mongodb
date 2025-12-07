// app.js
const express = require('express');
const cors = require('cors');
const { faker } = require('@faker-js/faker');
const mongoose = require('mongoose');

const { Schema } = mongoose;

const app = express();
const port = 3000;
const requestLogger = (request, response, next) => {
  console.log('Method:', request.method)
  console.log('Path:  ', request.path)
  console.log('Body:  ', request.body)
  console.log('---')
  next()
}


// Middlewares
app.use(express.json());
app.use(cors());
app.use(requestLogger);

// Connect to DB
mongoose.connect('mongodb://127.0.0.1:27017/iotdb');

// Define collections
const sensorSchema = new Schema({
  name: {type: String, required: true},
  type: {type: String, required: true},
  location: {type: String, required: true},
  manufacturer: {type: String, required: true},
  info: String
});

const userSchema = new Schema({
  name: {type: String, required: true},
  username: {type: String, required: true},
  password: {type: String, required: true},
  token: String,
  sensors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sensor',
  }],
});

const measurementSchema = new Schema({
  sensor_id: { type: mongoose.Schema.Types.ObjectId, ref: "Sensor" },
  value: {type: Number, required: true},
  unit: {type: String, required: true},
  analysis: String,
  timestamp: Date
});

const Sensor = mongoose.model('Sensor', sensorSchema);
const User = mongoose.model('User', userSchema);
const Measurement = mongoose.model('Measurement', measurementSchema);

// Sensor endpoint
// Get all sensors
app.get('/api/v1/sensors', async( req, res) => {
  try {
    const sensors = await Sensor.find();
    res.json(sensors)
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// creat a new sensor
app.post('/api/v1/sensors', async (req, res) => {
    try {
        // Parseta data payloadista
        const { name, type, location, manufacturer, info } = req.body;
         // Basic payload validation 
        const missing = [];
        if (!name) missing.push('name');
        if (!type) missing.push('type');
        if (!location) missing.push('location');
        if (!manufacturer) missing.push('manufacturer');
        if (missing.length > 0) {
          return res.status(400).json({
            error: `Missing required field(s): ${missing.join(', ')}`,
          });
        }
        // Tähän koodataan tietokannan käsittely
        const sensor = new Sensor({ name, type, location, manufacturer, info });
        const saved = await sensor.save();
        console.log(sensor);
        res.status(201).send(JSON.stringify(saved));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Delete a sensor
app.delete('/api/v1/sensors/:id', async (req, res) => {
    try {
        const deletedSensor = await Sensor.findByIdAndDelete(req.params.id);
        res.json({ message: 'Sensor deleted', id: req.params.id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// User endpoint
// Get all users
app.get('/api/v1/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Create a new user
app.post('/api/v1/users', async (req, res) => {
  try {
    const { name, username, password, token, sensor_id } = req.body;
    // Basic payload validation 
    const missing = [];
    if (!name) missing.push('name');
    if (!username) missing.push('username');
    if (!password) missing.push('password');
    if (missing.length > 0) {
      return res.status(400).json({
        error: `Missing required field(s): ${missing.join(', ')}`,
      });
    }

    // Validate and verify sensor existence if sensor_id provided
    let sensors = [];
    if (sensor_id) {
      if (!mongoose.Types.ObjectId.isValid(sensor_id)) {
        return res.status(400).json({ error: 'Invalid sensor_id format.' });
      }
      const sensorExists = await Sensor.exists({ _id: sensor_id });
      if (!sensorExists) {
        return res.status(404).json({ error: 'Sensor not found.' });
      }
      sensors = [sensor_id];
    }

    // Check duplicate username  
    const existing = await User.exists({ username });
    if (existing) return res.status(409).json({ error: 'Username already taken.' });

    const user = new User({name, username, password, token, sensors});
    const saved = await user.save();
    console.log(user);
    const safe = saved.toObject();
    delete safe.password;
    delete safe.token;
    res.status(201).json(safe);
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Delete a user
app.delete('/api/v1/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Measurement endpoint
// Get all measurements 
app.get('/api/v1/measurements', async (req, res) => {
  try {
    const measurements = await Measurement.find().populate('sensor_id');
    res.json(measurements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new measurement
app.post('/api/v1/measurements', async (req, res) => {
  try {
    const { sensor_id, value, unit, analysis, timestamp } = req.body;
    // Basic payload validation
    const missing = [];
    if (!sensor_id) missing.push('sensor_id');
    if (value === undefined || value === null) missing.push('value');
    if (!unit) missing.push('unit');
    // if (!analysis) missing.push('analysis');
    if (missing.length > 0) {
      return res.status(400).json({ error: `Missing required field(s): ${missing.join(', ')}` });
    }

    // Validate and verify sensor existence if sensor_id provided
    if (!mongoose.Types.ObjectId.isValid(sensor_id)) {
      return res.status(400).json({ error: 'Invalid sensor_id format.' });
    }

    const sensorExists = await Sensor.exists({ _id: sensor_id });
    if (!sensorExists) {
      return res.status(404).json({ error: 'Sensor not found.' });
    }

    const measurement = new Measurement({ sensor_id, value: Number(value), unit, analysis: analysis || null, timestamp: timestamp ? new Date(timestamp) : new Date()});
    const saved = await measurement.save();
    console.log(measurement);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a measurement
app.delete('/api/v1/measurements/:id', async (req, res) => {
  try {
    await Measurement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Measurement deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});