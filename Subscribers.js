import { useEffect, useState } from "react";

function Subscribers() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/subscribers")
      .then(res => res.json())
      .then(result => {
        console.log("DATA:", result); // 🔥 DEBUG
        setData(result);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="subscribers-container">
      <h1>Subscribers List</h1>

      <table className="subscribers-table">
        <thead>
          <tr>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td>No subscribers found</td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item._id}>
                <td>{item.email}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Subscribers;