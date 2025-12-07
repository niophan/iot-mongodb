const MeasurementForm =({onSubmit, sensorId, setSensorId, sensors, value, unit,analysis, setValue,setUnit, setAnalysis }) => {
return (
  <form onSubmit={onSubmit}>
        <select value={sensorId} onChange={e => setSensorId(e.target.value)}>
          <option value="">Select Sensor</option>
          {sensors.map(s => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <input placeholder="Value" value={value} onChange={e => setValue(e.target.value)} />
        <input placeholder="Unit" value={unit} onChange={e => setUnit(e.target.value)} />
        <input placeholder="Analysis" value={analysis} onChange={e => setAnalysis(e.target.value)} />
        <button>Add Measurement</button>
      </form>
)

}

export default MeasurementForm