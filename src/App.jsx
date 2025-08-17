import React from "react";
import { useState } from "react";

const App = ()=> {
const [count , setcount] = useState(0);

const increment =()=>{
  setcount(count+1);
}

const decrement =()=>{
  setcount(count-1);
}

const reset=()=>{
  setcount(0);
}

return(
<div className="container">

  <div className="count-container">
    <h2>Count : {count} </h2>
  </div>
  <div className="btn-container">
<button onClick={increment}>Increment</button>
<button onClick={decrement}>Decrement</button>
<button onClick={reset}>Reset</button>
  </div>
</div>

)
}

export default App