import { useState, useEffect } from "react";
import axios from "axios";

const useApiPut = (url, requestData) => {
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    const putData = async () => {
      try {
        const response = await axios.put(
          `https://ywqqcim8yf.execute-api.us-east-1.amazonaws.com/dev/api/${url}`,
          requestData
        );
        setData(response.data);
      } catch (error) {
        setError(error);
      }
    };

    if (requestData) {
      putData();
    }

    return () => {};
  }, [url, requestData]);

  return { error, data };
};

export default useApiPut;
