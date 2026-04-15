import { useRef, useEffect } from "react";

function AutoFocusForm() {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Auto Focus Form</h2>
      <input ref={inputRef} placeholder="Enter your name" />
    </div>
  );
}

export default AutoFocusForm;