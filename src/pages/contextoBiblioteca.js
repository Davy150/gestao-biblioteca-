import { createContext, useContext } from "react";

export const BibliotecaContext = createContext(null);
export const useBiblioteca = () => useContext(BibliotecaContext);
