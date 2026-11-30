import AddMovie from "./components/AddMovie";
import Controls from "./components/Controls";
import Movies from "./components/Movies";

function App() {
  return (
    <div>
      <h1 className="mb-4">Movie Watchlist</h1>

      <Controls />
      <AddMovie />

      <div className="mt-10">
        <h2>Movies</h2>
        <Movies />
      </div>
    </div>
  );
}

export default App;
