import { useState, useEffect } from "react";
import axios from "axios";

const UseApi = (url,params={}) => {
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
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

  }, [url,JSON.stringify(params)]);

  return { error, data };
};

export default UseApi;
