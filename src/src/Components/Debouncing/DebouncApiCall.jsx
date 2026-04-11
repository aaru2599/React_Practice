import { useEffect, useState } from "react";
import { useDebounce } from "./useDebounc";
import { useThrottle } from "../Throttling/Throttling";

const DebouncingApiCall = () => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [filteredData,setFilteredData]=useState([])
  const [loader, setLoader] = useState(false);

    const debounceSearch = useDebounce(query, 500);
  // const throttleSearch = useThrottle(query, 500);
  useEffect(() => {
  
    apiCall();
  }, []);
  useEffect(()=>{

    const result=data.filter((user)=>user.firstName.toLowerCase().includes(debounceSearch.toLowerCase()))
    setFilteredData(result)
  },[debounceSearch,data])

  
  const apiCall = async (searchQuery) => {
    try {
      setLoader(true);
      const res = await fetch(`https://dummyjson.com/users`);
      const apidata = await res.json();
      console.log("@AM apidata", apidata);

      setData(apidata.users);
    } catch (err) {
      console.log(err);
    } finally {
      setLoader(false);
    }
  };

  if (loader) {
    return <div>Loading...</div>;
  }
  console.log("@AM filtered Data",filteredData);
  
  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div>
        {data.map((user) => (
          <div key={user.id} style={{ marginTop: "10px" }}>
            <strong>
              {user.firstName} {user.lastName}
            </strong>
            <div>{user.email}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default DebouncingApiCall;
