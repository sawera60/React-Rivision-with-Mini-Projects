import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);      // ✅ success state
  const [loading, setLoading] = useState(true); // ✅ loading state
  const [error, setError] = useState(null);     // ✅ error state

  useEffect(() => {
    setLoading(true);  // start loading
    setError(null);    // reset error

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        return res.json();
      })
      .then((data) => {
        setData(data);   // success
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message); // error
        setLoading(false);
      });
  }, [url]); // re-run if URL changes

  return { data, loading, error };
}

export default useFetch;
