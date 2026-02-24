import { useState } from "react";
import Container from "./container";
import styles from "./data.module.css";
function data(item) {
  console.log("The clicked item is " + item);
}
function Data(props) {
  let inputtext=useState("...");
  let initialText=inputtext[0];
  let afterChange=inputtext[1];
  return (
    <Container>
      <h1>Hello,Suyash</h1>
      <input
        placeholder="Enter the name"
        onChange={(data) => {
          //i will use useState.
          afterChange(data.target.value);
        }}
      ></input>
      <p>The input item {initialText}</p>
      <ul>
        {props.items.map((item, index) => (
          <li className={styles.li}>
            <span>{item}</span>
            <button
              id={index}
              onClick={() => {
                data(item);
              }}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
      {data()}
    </Container>
  );
}
export default Data;
