import { memo, useEffect, useState } from "react";

const AutoComplete = () => {
  const [recipesData, setRecipesData] = useState([]);
  const [searchInput, setsearchInput] = useState("");
  const [showResults, setshowResults] = useState(false);
const [cache, setCache] = useState({});


  const fetchResult = async () => {
    if(cache[searchInput]){
        console.log("Cache Returened", searchInput);
        
        setCache(cache[searchInput])
        return
    }
    console.log("API Call",searchInput);
    
    const data = await fetch(
      "https://dummyjson.com/recipes/search?q=" + searchInput,
    );
    const json = await data.json();
    setRecipesData(json?.recipes);
    setCache((prev)=>({...prev, [searchInput]:json?.recipes}))
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResult();
    }, 300);
  return ()=>clearTimeout(timer)
  }, [searchInput]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "start",
        flexDirection: "column",
      }}
    >
      <h2>AutoComplete</h2>
      <div>
        <input
          type="text"
          name="search"
          value={searchInput}
          onChange={(e) => setsearchInput(e.target.value)}
          onFocus={() => setshowResults(true)}
          onBlur={() => setshowResults(false)}
        />
      </div>
      {showResults && (
        <div style={{ border: "1px solid black", padding: "20px" }}>
          {recipesData &&
            recipesData.map((recipe) => {
              return <div key={recipe.id}>{recipe.name}</div>;
            })}
        </div>
      )}
    </div>
  );
};

export default memo(AutoComplete);
