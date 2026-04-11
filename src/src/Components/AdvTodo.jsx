import { useState } from "react";

export const AdvTodo = () => {
  const [inputVal, setInputVal] = useState("");
  const [data, setData] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});
  const handleClick = () => {
    setData((prev) => [...prev, inputVal]);
  };

  const handleDelete = (id) => {
    setData((prev) => prev.filter((_, index) => index !== id));
  };
  const handleChecked = (index) => {
    console.log("checked");

    setCheckedItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  console.log(data, checkedItems);

  return (
    <div>
      <h2>Todo List</h2>
      <div style={{ display: "flex ", gap: "20px" }}>
        <input type="text" onChange={(e) => setInputVal(e.target.value)} />
        <button onClick={handleClick}>Add</button>
      </div>
      <div>
        {data &&
          data.map((item, index) => {
            return (
              <ul>
                <li key={index}>
                  <input
                    type="checkbox"
                    onChange={() => handleChecked(index)}
                    checked={checkedItems[index] || false}
                  />
                  <span
                    style={{
                      textDecoration: checkedItems[index]
                        ? "line-through"
                        : "none",
                      color: checkedItems[index] ? "gray" : "black",
                    }}
                  >
                    
                    {item}
                  </span>

                  <button onClick={() => handleDelete(index)}>Delete</button>
                </li>
              </ul>
            );
          })}
      </div>
    </div>
  );
};
