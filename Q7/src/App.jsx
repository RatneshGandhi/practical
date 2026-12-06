import ItemList from "./components/ItemList.jsx";

function App() {
  return (
    <div className="container">
      <h1>Course Directory (Fetched from JSON)</h1>
      <p>Data loaded dynamically from <code>public/data.json</code>:</p>
      <ItemList />
    </div>
  );
}

export default App;
