const SenSorDisplay =({sensors, deleteSensor}) => {
  return (
    <table border={1} width="100%">
        <thead>
          <tr>
            <th>Name</th><th>Type</th><th>Location</th><th>Manufacture</th><th>Info</th><th>Optional</th>
          </tr>
        </thead>
        <tbody>
          {sensors.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.type}</td>
              <td>{s.location}</td>
              <td>{s.manufacturer}</td>
              <td>{s.info}</td>
              <td><button onClick={() => deleteSensor(s._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
  )
}

export default SenSorDisplay