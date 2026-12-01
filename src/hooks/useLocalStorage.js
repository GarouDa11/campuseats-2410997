import { useEffect, useState } from "react";

function read(key, initialValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => read(key, initialValue));
  const [currentKey, setCurrentKey] = useState(key);

  if (key !== currentKey) {
    setCurrentKey(key);
    setValue(read(key, initialValue));
  }
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}
export default useLocalStorage;
