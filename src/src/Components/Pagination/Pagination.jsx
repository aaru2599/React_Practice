import { memo, useEffect, useState } from "react";

const Pagination = () => {
  const [recipe, setrecipe] = useState([]);
  const [data, setData] = useState();
  const [skip, setSkip] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [loader, setLoader] = useState(true);

  let limit = 10;
  const handleClick = (id) => {
    setSkip(limit * id);
    setCurrentPage(id);
  };
  const fetchData = async () => {
    setLoader(true);
    const json = await fetch(
      `https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`,
    );
    const apiData = await json.json();
    setLoader(false);
    setData(apiData);
    setrecipe(apiData.recipes);
  };
  useEffect(() => {
    fetchData();
  }, [skip]);
  const totalPages = data ? Math.ceil(data.total / limit) : 0;
  console.log(totalPages);

  console.log(recipe);

  return (
    <div>
      <h2>Pagination</h2>
      <div>
        {loader ? <div>Loading....</div>:
          recipe.map((item) => {
            return (
              <div key={item.id}>
                <div>
                  <span>{item.id}. </span>
                  <span>{item.name}</span>
                </div>
              </div>
            );
          })}
      </div>
      {}
      <div style={{ display: "flex", gap: "10px" }}>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            onClick={() => handleClick(index)}
            key={index}
            disabled={index === currentPage}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default memo(Pagination);
