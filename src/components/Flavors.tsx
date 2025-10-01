const Flavors = () => {
  const flavors = [
    "chocolate moist",
    "red velvet",
    "ube",
    "mocha",
    "vanilla chiffon",
  ];
  return (
    <section>
      <div className="flex w-full gap-5 border">
        {flavors.map((flavor, i) => (
          <div key={i} className="border whitespace-nowrap">
            {flavor}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Flavors;
