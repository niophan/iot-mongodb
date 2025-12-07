const UserDisplay =({users, deleteUser}) => {
  return (
    <table border={1} width="100%">
        <thead>
          <tr>
            <th>Name</th><th>Username</th><th>Optional</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.username}</td>
              <td><button onClick={() => deleteUser(u._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
  )
}

export default UserDisplay