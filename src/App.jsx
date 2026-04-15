import React from "react";
import Header from "/Header";
import Face from "../Face";
import "./App.css";

export default function App() {
  // const [Input, setInput] = React.useState("hello");
  // setInput("world");
  // console.log(Input);

  // function handleClick() {
  //   setInput("definetly");
  // }

  const [count, setCount] = React.useState(10);

  return (
    <>
      <Header />

      <Face />
    </>
  );
}
