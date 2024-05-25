import { useState, useEffect } from "react";
import axios from "axios";

const UseApi = (url,params={},execute=false) => {
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    if(execute){
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://ywqqcim8yf.execute-api.us-east-1.amazonaws.com/dev/api/${url}`,{params}
        );
        setData(response.data);
      } catch (error) {
        setError(error);
      }
    };

    fetchData();
    }
  }, [execute]);

  return { error, data };

};

export default UseApi;
