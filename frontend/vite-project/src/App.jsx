import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([]);

  const API = "http://localhost:5050/api/person";

  // GET DATA
  const fetchData = async () => {
    const res = await fetch(API);
    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ADD DATA
  const addPerson = async () => {
    if (!name || !age || !email) {
      alert("Fill all fields");
      return;
    }

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, email }),
    });

    setName("");
    setAge("");
    setEmail("");
    fetchData();
  };

  // DELETE
  const deletePerson = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    fetchData();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Person</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <button onClick={addPerson}>Add</button>

      <h2>All Persons</h2>

      {data.map((item) => (
        <div key={item._id}>
          {item.name} - {item.age} - {item.email}
          <button onClick={() => deletePerson(item._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;