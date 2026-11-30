import {  useMemo, useState, useEffect } from "react"

export const Counter = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Sangar");
    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);
    const double = doubleNumber(number);
    const double1 = useMemo(() => {
        return doubleNumber(number);
    },[number])
    const themeStyle = {
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black"
    }

    function doubleNumber(number) {
        for (let i = 0; i <100000000000; i++)
        {
            console.log();
        }
        return number * 2;
        
    }

    useEffect(() => {
        setCount(10);
        setName("hi");
    }, [name]);
    console.log(count);
    console.log(name)
    function handleAdd() {
        setCount(count + 1);
    }
    function handleSub() {
        if (count > 0) {
            setCount(count - 1);
        }
    }
    function handleReset() {
        setCount(0);
    }
    return (
      <div>
        <h1>counter</h1>
        <div>{count}</div>
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleSub}>subtract</button>
        <button onClick={handleReset}>Reset</button>

        <h2>name</h2>
        <div>{name}</div>
        <button onClick={() => setName("Sangar")}>change name</button>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <div style={themeStyle}>{double}</div>
        <div style={themeStyle}>{double1}</div>
        <button onClick={() => setDark((prevDark) => !prevDark)}>
          Toggle Theme
        </button>
      </div>
    );
}