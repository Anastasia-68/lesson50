import React from "react";

const ChildButton = ({ onClick }) => {
  console.log("Ререндер ChildButton");
  return <button onClick={onClick}>Увеличить счётчик</button>;
};

export default React.memo(ChildButton);
