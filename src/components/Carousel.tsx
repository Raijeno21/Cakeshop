const Carousel = () => {
  return (
    <section className="relative flex h-[25vh] w-[90%] justify-between rounded-xl bg-white">
      <article className="flex flex-col items-center justify-center pl-5">
        <h1 className="text-xl">Up to 30% offer</h1>
        <p className="text-maincolor">Enjoy our big offer</p>
        <button className="bg-maincolor hover:bg-secondary mt-2 cursor-pointer rounded-md px-5 py-2 text-xs text-white">
          {" "}
          Shop Now
        </button>
      </article>
      <article className="relative flex w-1/2 items-center">
        <img src="redcake.png" />
      </article>
      <div className="absolute bottom-0 flex h-10 w-full items-center justify-center gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={`currentCarousel${i} border-maincolor aspect-square h-2 rounded-full border`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Carousel;
