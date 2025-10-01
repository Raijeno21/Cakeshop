import Carousel from "../components/Carousel";
import Flavors from "../components/Flavors";

const Home = () => {
  return (
    <main>
      <div className="flex w-full justify-center pt-5">
        <Carousel />
      </div>
      <div>
        <Flavors />
      </div>
    </main>
  );
};

export default Home;
