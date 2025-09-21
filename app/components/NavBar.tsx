import Link from "next/link";

const NavBar = () => {
  const navLinks = [
    { id: 0, name: "Home", link: "/" },
    { id: 2, name: "Login", link: "/auth/login" },
    { id: 1, name: "About", link: "/about" },
  ];

  return (
    <div className="w-full bg-amber-200 flex justify-evenly py-2 font-bold text-base dark:bg-black dark:border-b-2 dark:border-b-white">
      {navLinks.map((nav) => (
        <Link key={nav.id} href={nav.link}>
          {nav.name}
        </Link>
      ))}
    </div>
  );
};

export default NavBar;
