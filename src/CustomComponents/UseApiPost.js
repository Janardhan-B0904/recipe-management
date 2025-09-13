import { useState, useEffect } from "react";
import axios from "axios";
import { RecipeAPIBaseUrl } from "../RecipeApi/RecipeAPI";

const useApiPost = (endpoint) => {
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);
  
    
      const postData = async (endpoint,body) => {
       
        try {
          const response = await axios.post(
            `${RecipeAPIBaseUrl}${endpoint}`,body
          );
          setData(response.data);
        } catch (errors) {
          console.log(errors,"errorsasddsd");
          setError(errors);
        }
      };
  
    
  
    return { postData, error, data };
  };
  
  export default useApiPost;
  