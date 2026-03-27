
import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try{
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!res.ok){
        throw new Error("Failed to fetch Data");
      }

      const data = await res.json();
      console.log(data);
      setUsers(data);
    } catch(err){
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="container">
      <h1>Users List</h1>

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      <div className="users">
        { !loading && !error && 
          users.map((user) => (
            <div className="card" key={user.id}> 
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default App
