const MeasurementDisplay =({measurements, sensors, deleteMeasurement}) => {
  return (
    <table border={1} width="100%">
        <thead>
          <tr>
            <th>Sensor Name</th><th>Value</th><th>Unit</th><th>Analysis</th><th>Optional</th>
          </tr>
        </thead>
        <tbody>
          {measurements.map(m => (
            <tr key={m._id}>
              <td>{
                // handle both populated sensor object and plain id
                typeof m.sensor_id === 'object'
                  ? m.sensor_id?.name
                  : sensors.find(s => s._id === m.sensor_id)?.name
              }</td>
              <td>{m.value}</td>
              <td>{m.unit}</td>
              <td>{m.analysis}</td>
              <td><button onClick={() => deleteMeasurement(m._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
  )
}

export default MeasurementDisplay