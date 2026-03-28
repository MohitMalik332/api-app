
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try{
      const res = await fetch("https://randomuser.me/api/?results=12");

      if (!res.ok){
        throw new Error("Failed to fetch Data");
      }

      const data = await res.json();
      console.log(data);
      setUsers(data.results);
    } catch(err){
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredUsers = users.filter(user => 
    `${user.name.first} ${user.name.last}`
    .toLowerCase()
    .includes(search.toLowerCase())
  )


  return (
    <div className="container">
      <h1>Users List</h1>

      <input 
        type="text" 
        placeholder='Search User'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      <div className="users">
        { !loading && !error && 
          filteredUsers.map((user, index) => (
            <div className="card" key={index}> 
              <img src={user.picture.large} alt="user" />
              <h3>{user.name.first} {user.name.last}</h3>
              <p>{user.email}</p>
              <p>{user.location.country}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default App
