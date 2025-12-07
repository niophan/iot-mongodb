const SensorForm =({onSubmit, sensorName, sensorType, sensorLocation, sensorManufacture,sensorInfo, setSensorName,setSensorType, setSensorLocation, setSensorManufacture, setSensorInfo }) => {
return (
  <form onSubmit={onSubmit}>
    <input placeholder="Name" value={sensorName} onChange={e => setSensorName(e.target.value)} />
    <input placeholder="Type" value={sensorType} onChange={e => setSensorType(e.target.value)} />
    <input placeholder="Location" value={sensorLocation} onChange={e => setSensorLocation(e.target.value)} />
    <input placeholder="Manufacturer" value={sensorManufacture} onChange={e => setSensorManufacture(e.target.value)} />
    <input placeholder="Info" value={sensorInfo} onChange={e => setSensorInfo(e.target.value)} />
    <button>Add Sensor</button>
  </form>
)

}

export default SensorForm