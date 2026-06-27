"use client";

import { createContext, useContext, useState } from "react";

const MyContext = createContext(undefined);

export function MyProvider({ children }) {
  const [state, setState] = useState(null);

  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
}

export function useMyContext() {
  const context = useContext(MyContext);
  if (context === undefined) {
    throw new Error("useMyContext must be used within MyProvider");
  }
  return context;
}
2