import { useState } from "react";

function Counter() {

const [count, setCount] = useState(0);
const [name, setName] = useState("React");
const [visible, setVisible] = useState(true);
const [products, setProducts] = useState(["jabłko, ", "ser"]);
const [user, setUser] = useState({
    name: "Jan",
    age: 18
});
const [active, setActive] = useState(false);

function add() {
    setCount(count + 1);
}
function subtract() {
    setCount(count - 1);
}

function reset() {
    setCount(0);
}

  return (
    <div>
        <p>Licznik: {count}</p>
        <p>Nazwa: {name}</p>
        <p>Widzialność: {visible ? "true" : "false"}</p>
        <p>produkty: {products}</p>
        <p>Użytkownik: {user.name}</p>
        <p>Użytkownik: {user.age}</p>
        <p>Aktywność: {active ? "Aktywny" : "Nieaktywny"}</p>
      <button onClick={add}>
        +
      </button>
      <button onClick={subtract}>
        -
      </button>
      <button onClick={reset}>
        Reset
      </button>
      <button onClick={() => setVisible(!visible)}>
        Zmień visivlility
      </button>
      <button onClick={() => setActive(!active)}>
        zmień aktywność
      </button>
    </div>
  );
}

export default Counter;