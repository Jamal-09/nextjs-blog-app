import Link from "next/link";

const AboutPage = () => {
  return (
    <div className="h-full flex flex-col space-y-4 justify-center mt-24 px-24 text-center">
      <h1>AboutPage</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta,
        excepturi!
      </p>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta,
        excepturi!
      </p>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta,
        excepturi!
      </p>
      <Link
        href="/"
        className="bg-green-700 font-bold text-center px-4 py-2 rounded-lg hover:bg-green-500 w-max mx-auto"
      >
        Go Home ➡
      </Link>
    </div>
  );
};

export default AboutPage;
