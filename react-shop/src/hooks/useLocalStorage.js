import { useEffect, useState } from "react";

// useState that remembers its value in this browser
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private browsing: the value lasts until the page closes
    }
  }, [key, value]);

  return [value, setValue];
}
