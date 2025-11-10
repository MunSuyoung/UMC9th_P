import { useEffect, useMemo, useState } from "react";

const STALE_TIME = 5*60*1_000;

//로컬스토리지에 저장할 데이터의 구조
interface CacheEntry<T>{
  data:T;
  lastFetched:number; //마지막으로 데이터를 가져온 시점 타임스탬프
}

export const useCustomFetch = <T>(url:string):{data:T|null,isPending:boolean,isError:boolean} => {
    const[data,setData] = useState<T|null>(null);
    const[isPending,setIsPending] = useState<boolean>(false);
    const[isError,setIsError] = useState<boolean>(false);

    const storageKey = useMemo(():string=>url,[url]);

    useEffect(():void=>{
        setIsError(false);

        const fetchData = async (): Promise<void> => {
            const currentTime = new Date().getTime();
            const cachedItem = localStorage.getItem(storageKey);
        //캐시 데이터 확인, 신선도 검증
            if(cachedItem){
                try{
                    const cachedData: CacheEntry<T> = JSON.parse(cachedItem);
                    //캐시가 신선한 경우(STALE_TIME 이내)
                    if(currentTime - cachedData.lastFetched < STALE_TIME){
                        setData(cachedData.data);
                        setIsPending(false);
                        console.log('캐시 데이터 사용',url);
                        return;
                    }

                    //캐시가 만료된 경우(STALE_TIME 초과)
                    setData(cachedData.data);
                    console.log('만료된 캐시 데이터',url);
                }catch{
                    localStorage.removeItem(storageKey);
                    console.log('캐시 에러: 캐시 삭제함',url);
                }


            }
            setIsPending(true);

        try{
            const response = await fetch(url);
            if(!response.ok){
                throw new Error('Failed to fetch data');
            }
            const data = (await response.json()) as T;
            setData(data);
        }catch(error){
            setIsError(true);
            console.log(error);
        }finally{
            setIsPending(false);
        }
    };
    
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url, storageKey]);

    return { data, isPending, isError };
};