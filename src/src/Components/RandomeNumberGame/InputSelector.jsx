import React, { useRef } from "react";

function InputFocus() {
  const inputRef = useRef(null);
  const handleClick = () => {
    inputRef.current.focus();
  };
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <input
        type="text"
        ref={inputRef}
        placeholder="Type here"
        style={{ padding: "8px", fontSize: "16px", marginRight: "10px" }}
      />
      <button onClick={handleClick} style={{ padding: "8px 12px" }}>
        Focus Input
      </button>
    </div>
  );
}

export default InputFocus;
