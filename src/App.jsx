import React, { createContext, useState } from "react";
import Component1 from "./components/Component1";

export const Context = createContext();
const App = () => {
  const [count, setCount] = useState(0);
  return (
    <Context.Provider value={{
      count, setCount
    }}>
      <div className="border p-4 m-4">
        <h2>App {count}</h2>
        <Component1 />
      </div>
    </Context.Provider>
  );
};

export default App;
