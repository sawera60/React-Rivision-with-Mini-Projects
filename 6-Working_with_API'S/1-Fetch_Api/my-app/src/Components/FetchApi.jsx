import React, { useEffect, useState } from "react";

function FetchApi() {
  const [data, setData] = useState([]);
  const getData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      console.log(data);
      setData(data); // usestate wala data ha yeh
    } catch (err) {
      console.log("error", err);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <>
      <div>
        {data ? (
          data.map((currVal) => {
            console.log(currVal);
            return (
              <div>
                <h2>{currVal.title}</h2>
                <p>{currVal.body}</p>
              </div>
            );
          })
        ) : (
          <p>Data not found</p>
        )}
      </div>
    </>
  );
}

export default FetchApi;
