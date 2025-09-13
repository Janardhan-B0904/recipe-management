import { useState, useEffect } from "react";
import axios from "axios";

const UseApi = (url,params={},execute) => {
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [executed,Setexecuted] =useState(true)

  useEffect(() => {
    if(executed){
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://4mb6nsna60.execute-api.ap-south-1.amazonaws.com/dev/api/${url}`,{params}
        );
        setData(response.data);
      } catch (error) {
        setError(error);
      }
    };

    fetchData();
    }
  }, [executed,url]);

  return { error, data };

};

export default UseApi;
