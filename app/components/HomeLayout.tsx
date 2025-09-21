import React from "react";
import NavBar from "./NavBar";
import Header from "./Header";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <NavBar />
      <Header />
      <div className="m-2">{children}</div>
    </>
  );
};

export default HomeLayout;
