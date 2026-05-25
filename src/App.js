import React from 'react';
import './index.css'; 
export default function App() {
  return (
    
    <div className="App">
      <div className="container">
        <Add />
      </div>
    </div>
  );
}

function Add(){
const [num1, setNum1] = React.useState("");
const [num2, setNum2] = React.useState("");
const [result, setResult] = React.useState(0);

function handleClear() {
  setNum1("");
  setNum2("");
  setResult(0);
} 

  return <form className="Add">
    <h1>Calculator</h1>
    <input type="number" placeholder="Enter 1st number" value={num1} onChange={(e) => setNum1(Number(e.target.value))} />

    <input type="number" placeholder="Enter 2nd number" value={num2} onChange={(e) => setNum2(Number(e.target.value))} />
<div className="button-holder">
    <button type="button" onClick={() =>  setResult(Number(num1) + Number(num2))}>
      +
    </button>
    <button type="button" onClick={() => setResult(Number(num1) - Number(num2))}>
      -
    </button>
    <button type="button" onClick={() => setResult(Number(num1) * Number(num2))}>
     ×
    </button>
    <button type="button" onClick={() => setResult(Number(num1) / Number(num2))}>
      ÷
    </button></div>
    <div className="result-holder">
    <p>Result: {result}</p></div>

<button type="button" onClick={handleClear} className="clear-btn">
      Clear
    </button>
  </form>
}