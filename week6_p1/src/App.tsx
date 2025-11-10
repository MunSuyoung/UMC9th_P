import { useEffect, useState } from 'react';
import './App.css'

interface Post{
  id:number;
  name:string;
  email:string;
}

function App() {
  const[data,setData] = useState<Post|null>(null);

  useEffect(():void=>{
    const fetchData = async (): Promise<void> => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await response.json() as Post;
      setData(data);
    };
    fetchData();
  }, []);

  return(
    <>
    <h1>Tanstack Query</h1>
    {JSON.stringify(data)}
    </>
  );
}

export default App
