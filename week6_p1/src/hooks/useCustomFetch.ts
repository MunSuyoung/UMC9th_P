import { useEffect, useState } from "react";


export const useCustomFetch = <T>(url:string):{data:T|null} => {
    const[data,setData] = useState<T|null>(null);

  useEffect(():void=>{
    const fetchData = async (): Promise<void> => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json() as T;
      setData(data);
    };
    fetchData();
  }, [url]);

  return {data};
};