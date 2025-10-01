import Navigation from "./components/Navigation";
import Home from "./pages/Home";

const App = () => {
  return (
    <main className="">
      <Home />
      <div className="relative">
        <Navigation />
      </div>
    </main>
  );
};

export default App;
