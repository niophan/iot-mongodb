import { useState, useEffect } from 'react'
import sensorService from './services/sensors'
import userService from './services/users'
import measurementService from './services/measurements'
import Notification from './components/Notification'
import UserForm from './components/UserForm'
import SensorForm from './components/SensorForm'
import MeasurementForm from './components/MeasurementForm'
import SenSorDisplay from './components/SensorDisplay'
import MeasurementDisplay from './components/MeasurementDisplay'
import UserDisplay from './components/UserDisplay'

const App = () => {

  // DATA ARRAYS
  const [sensors, setSensors] = useState([]);
  const [users, setUsers] = useState([]);
  const [measurements, setMeasurements] = useState([]);

  // SENSOR FORM
  const [sensorName, setSensorName] = useState('');
  const [sensorType, setSensorType] = useState('');
  const [sensorLocation, setSensorLocation] = useState('');
  const [sensorManufacture, setSensorManufacture] = useState('');
  const [sensorInfo, setSensorInfo] = useState('');

  // USER FORM
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');

  // MEASUREMENT FORM
  const [sensorId, setSensorId] = useState('');
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState('');
  const [analysis, setAnalysis] = useState('');

  // NOTIFICATION
  const [notification, setNotification] = useState(null)
  const [messageColor, setMessageColor] = useState(null)


  // FETCH ALL ON LOAD
  useEffect(() => {
    sensorService.getAll().then((initialSensors) => setSensors(initialSensors));
    userService.getAll().then((initialUsers) => setUsers(initialUsers));
    measurementService.getAll().then((initialMeasurements) => setMeasurements(initialMeasurements));
  }, []);

  // -------------------------------
  // CREATE SENSOR
  const addSensor = (e) => {
    e.preventDefault();

    const obj = {
      name: sensorName,
      type: sensorType,
      location: sensorLocation, 
      manufacturer: sensorManufacture,
      info: sensorInfo
    };

    sensorService.create(obj).then(newSensor => {
      setSensors([...sensors, newSensor]);
      setMessageColor('success');
      setNotification(`Added ${sensorName}`);
      setTimeout(() => {
            setNotification(null)
        }, 5000);
      setSensorName('');
      setSensorType('');
      setSensorLocation('');
      setSensorManufacture('');
      setSensorInfo('');
    });
  };

  // DELETE SENSOR
  const deleteSensor = (id) => {
    const selectedSensor = sensors.find(s => s._id === id)
    if(window.confirm(`Delete ${selectedSensor.name} ?`)) {
    sensorService
    .remove(id)
    .then(() => {
      setSensors(sensors.filter(s => s._id !== id))
      setMessageColor('error');
      setNotification(`Deleted`);
      setTimeout(() => {
            setNotification(null)
        }, 5000);
    })
    .catch(err => console.log(err))
    }
  };

  // -------------------------------
  // CREATE USER
  const addUser = (e) => {
    e.preventDefault();

    const user = {
      name: fullName,
      username,
      password,
      token
    };

    userService.create(user).then(newUser => {
      setUsers([...users, newUser]);
      setMessageColor('success');
      setNotification(`Added ${fullName}`);
      setTimeout(() => {
            setNotification(null)
        }, 5000);
      setFullName('');
      setUsername('');
      setPassword('');
      setToken('');
    });
  };

  // DELETE USER
  const deleteUser = (id) => {
    const selectedUser = users.find(s => s._id === id)
    if(window.confirm(`Delete ${selectedUser.name} ?`)) {
    userService
    .remove(id)
    .then(() => {
      setUsers(users.filter(u => u._id !== id))
      setMessageColor('error');
      setNotification(`Deleted`);
      setTimeout(() => {
            setNotification(null)
        }, 5000);
    })
    .catch(err => console.log(err))
    }
  };

  // -------------------------------
  // CREATE MEASUREMENT
  const addMeasurement = (e) => {
    e.preventDefault();

    const m = {
      sensor_id: sensorId,
      value: Number(value),
      unit,
      analysis
    };

    measurementService.create(m).then(newM => {
      const sensorObj = sensors.find(s => s._id === sensorId);
      // Store populated sensor locally so name appears immediately
      const withSensor = sensorObj ? { ...newM, sensor_id: sensorObj } : newM;
      setMeasurements([...measurements, withSensor]);
      setMessageColor('success');
      setNotification(`Added ${sensorId}`);
      setTimeout(() => {
            setNotification(null)
        }, 5000);
      setSensorId('');
      setValue('');
      setUnit('');
      setAnalysis('');
    });
  };


  // DELETE MEASUREMENT
  const deleteMeasurement = (id) => {
    const selectedMeasurement = measurements.find(s => s._id === id)
    const sensorName = sensors.find(s => s._id === selectedMeasurement.sensor_id)?.name
    if(window.confirm(`Delete measurement from ${sensorName} (${selectedMeasurement.value} ${selectedMeasurement.unit}) ?`)) {
      measurementService
      .remove(id)
      .then(() => {
        setMeasurements(prevMeasurements => prevMeasurements.filter(m => m._id !== id))
        setMessageColor('error');
        setNotification(`Deleted`);
        setTimeout(() => {
            setNotification(null)
        }, 5000);
      })
      .catch(err => console.log(err))
    }
  };

  // -------------------------------------------------------


  return (
    <div style={{ padding: 20 }}>

      <h1>IoT Dashboard</h1>
      <Notification message={notification} messageColor={messageColor}/>

      {/* ------------------ SENSORS -------------------- */}
      <h2>Sensors</h2>

      <SensorForm 
        onSubmit={addSensor}
        sensorName={sensorName}
        sensorType={sensorType}
        sensorLocation={sensorLocation}
        sensorManufacture={sensorManufacture}
        sensorInfo={sensorInfo}
        setSensorName={setSensorName}
        setSensorType={setSensorType}
        setSensorLocation={setSensorLocation}
        setSensorManufacture={setSensorManufacture}
        setSensorInfo={setSensorInfo}
      />

      <SenSorDisplay 
        sensors={sensors}
        deleteSensor={deleteSensor}
      />

      {/* ------------------ USERS -------------------- */}
      <h2>Users</h2>
      <UserForm 
        onSubmit={addUser}
        fullName={fullName}
        username={username}
        password={password}
        setFullName={setFullName}
        setUsername={setUsername}
        setPassword={setPassword}
        setToken={setToken}
      />

      <UserDisplay
      users={users}
      deleteUser={deleteUser}
      />

      {/* ------------------ MEASUREMENTS -------------------- */}
      <h2>Measurements</h2>
      
      <MeasurementForm 
        onSubmit={addMeasurement}
        setSensorId={setSensorId}
        sensors={sensors}
        value={value}
        unit={unit}
        analysis={analysis}
        setValue={setValue}
        setUnit={setUnit}
        setAnalysis={setAnalysis}
      />

      <MeasurementDisplay
        measurements={measurements}
        sensors={sensors}
        deleteMeasurement={deleteMeasurement}
      />

    </div>
  );
};

export default App;
