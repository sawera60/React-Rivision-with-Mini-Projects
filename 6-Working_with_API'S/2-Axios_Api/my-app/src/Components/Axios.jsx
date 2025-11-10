import React, { useEffect, useState } from "react";
import axios from "axios";

function Axios() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/users");
      console.log(response.data); // axios stores JSON data inside response.data
      setData(response.data);     // update state
    } catch (err) {
      console.log("error", err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      {data.length > 0 ? (
        data.map((currVal) => (
          <div key={currVal.name}>
            <h2>{currVal.email}</h2>
            <p>{currVal.username}</p>
          </div>
        ))
      ) : (
        <p>Data not found</p>
      )}
    </div>
  );
}

export default Axios;
