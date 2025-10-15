import { useState } from "react";

function ColorSwitcher() {
    const [color, setColor] = useState("gray");

    const colorArray = ["pink", "brown", "lightblue", "steelBlue", "teal"];
    
    const randomColor = () => {
        const randomIndex = Math.floor(Math.random() * colorArray.length);
        setColor(colorArray[randomIndex]);
    };

    const red = () => {setColor("red");};
    const green = () => {setColor("green")};
    const yellow = () => {setColor("yellow")};
    const reset = () => {setColor("gray");}


    return (
      <div style={{ backgroundColor: color }}>
        <h1>{color}</h1>
        <button onClick={red}>Red</button>
        <button onClick={green}>Green</button>
        <button onClick={yellow}>Yellow</button>
        <button onClick={reset}>Reset</button>
        <button onClick={randomColor}>Random</button>
      </div>
    );
};


export default ColorSwitcher;
