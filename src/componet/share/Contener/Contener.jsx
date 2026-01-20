import React from "react";

const Container = ({ children }) => {
  return (
    <main className="max-w-[1240px] mx-auto ">
      {children}
    </main>
  );
};

export default Container;