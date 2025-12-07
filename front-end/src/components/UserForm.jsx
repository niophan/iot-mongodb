const UserForm =({onSubmit, fullName, username, password, token, setFullName,setUsername, setPassword, setToken }) => {
return (
  <form onSubmit={onSubmit}>
        <input placeholder="Full name" value={fullName} onChange={e => setFullName(e.target.value)} />
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <input placeholder="Token" value={token} onChange={e => setToken(e.target.value)} />
        <button>Add User</button>
  </form>
)

}

export default UserForm