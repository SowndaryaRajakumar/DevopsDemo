import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function BMI() {
const [weight, setWeight] = useState("");
const [height, setHeight] = useState("");
const [bmi, setBmi] = useState("");

const calculateBMI = () => {
const h = height / 100;

const result = weight / (h * h);

setBmi(result.toFixed(2));
};

return (
<div>
<h1>BMI Calculator</h1>

<input
type="number"
placeholder="Weight (kg)"
value={weight}
onChange={(e) => setWeight(e.target.value)}
/>

<br />

<input
type="number"
placeholder="Height (cm)"
value={height}
onChange={(e) => setHeight(e.target.value)}
/>

<br />

<button onClick={calculateBMI}>
Calculate BMI
</button>

<h2>BMI: {bmi}</h2>
</div>
);
}

export default BMI;
