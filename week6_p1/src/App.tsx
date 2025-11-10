import './App.css'
import { useCustomFetch } from './hooks/useCustomFetch';

interface Post{
  id:number;
  name:string;
  email:string;
}

function App() {
  const {data} = useCustomFetch<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );

  return(
    <>
    <h1>Tanstack Query</h1>
    {JSON.stringify(data)}
    </>
  );
}

export default App
