import { memo, useEffect, useRef, useState } from "react";
const OTP_DIGIT_COUNT = 5;
const OTPComponent = () => {
  const [inputArr, setInputArr] = useState(new Array(OTP_DIGIT_COUNT).fill(""));
  const inputRef = useRef([]);
  useEffect(() => {
    inputRef.current[0]?.focus();
  }, []);
  const handleChange = (value, index) => {
    if (isNaN(value)) return;
    console.log(value);
    const newValue = value.trim();
    const newArr = [...inputArr];
    newArr[index] = newValue.slice(-1);
    setInputArr(newArr);
    newValue && inputRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (!e.target.value && e.key === "Backspace") {
      inputRef.current[index - 1]?.focus();
    }
  };
  return (
    <div>
      <h2>OTPComponent</h2>
      {inputArr.map((item, index) => {
        return (
          <input
            key={index}
            style={{ width: "50px", height: "50px", fontSize: "24px" }}
            type="text"
            id=""
            ref={(input) => (inputRef.current[index] = input)}
            value={inputArr[index]}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        );
      })}
    </div>
  );
};

export default memo(OTPComponent);
