import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export function useDecks() {
  return useContext(AppContext);
}
