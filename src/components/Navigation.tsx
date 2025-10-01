import { icons } from "../svgIcons/icons";
const Navigation = () => {
  const navigation = [
    { name: "Home", icon: icons.heart },
    { name: "Favorite", icon: icons.heart },
    { name: "Search", icon: icons.heart },
    { name: "Profile", icon: icons.heart },
    { name: "Menu", icon: icons.heart },
  ];
  return (
    <section className="fixed bottom-0 h-[8%] w-full items-center bg-white text-white">
      <nav className="flex h-full items-center justify-between gap-2 border">
        {navigation.map((nav, i) => (
          <div
            key={i}
            className="text-maincolor hover:bg-maincolor hover:text-pastel flex h-full cursor-pointer flex-col items-center justify-center px-3"
          >
            <div className="aspect-square h-8">{nav.icon}</div>
            <div>{nav.name}</div>
          </div>
        ))}
      </nav>
    </section>
  );
};

export default Navigation;
