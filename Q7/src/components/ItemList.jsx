import { useEffect, useState } from "react";

function ItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch data from public/data.json when component mounts
    fetch("/data.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch JSON data.");
        }
        return response.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading data...</p>;
  }

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  return (
    <ul className="course-list">
      {items.map((item) => (
        <li key={item.id} className="course-item">
          <strong>{item.title}</strong> — {item.instructor} ({item.credits}{" "}
          Credits)
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
