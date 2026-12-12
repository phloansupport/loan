import { createContext, useContext } from "react";

const BorrowerContext = createContext({ data: null, loading: true, error: null, refresh: () => {} });

export function BorrowerProvider({ value, children }) {
  return <BorrowerContext.Provider value={value}>{children}</BorrowerContext.Provider>;
}

export function useBorrowerAccount() {
  return useContext(BorrowerContext);
}