import { useEffect, useState } from "react";

const API_URL = "https://uselessfacts.jsph.pl/api/v2/facts/random";

function App() {
  const [fact, setFact] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setFact(data.text); // API returns fact in "text"
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1>Random Fact</h1>
      {loading ? <p>Loading...</p> : <p>{fact}</p>}
    </div>
  );
}

export default App;
