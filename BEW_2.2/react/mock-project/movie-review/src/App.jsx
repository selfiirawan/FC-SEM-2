import AddMovie from "./components/AddMovie";
import Controls from "./components/Controls";

function App() {
  return (
    <div>
      <h1 className="mb-4">Movie Watchlist</h1>

      <Controls />
      <AddMovie />
    </div>
  );
}

export default App;
