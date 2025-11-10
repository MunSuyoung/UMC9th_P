import { useEffect, useState } from "react";


export const useCustomFetch = <T>(url:string):{data:T|null,isPending:boolean} => {
    const[data,setData] = useState<T|null>(null);
    const[isPending,setIsPending] = useState<boolean>(false);

  useEffect(():void=>{
        const fetchData = async (): Promise<void> => {
            setIsPending(true);
        try{
            const response = await fetch(url);
            const data = (await response.json()) as T;
            setData(data);
        }catch(error){
            console.log(error);
        }finally{
            setIsPending(false);
        }
    };
    fetchData();
  }, [url]);

  return {data, isPending};
};