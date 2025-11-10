import './App.css'
import { useCustomFetch } from './hooks/useCustomFetch';

interface Post{
  id:number;
  name:string;
  email:string;
}

function App() {
  const {data,isPending,isError} = useCustomFetch<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if(isError){
    return <div>응 에러야 고쳐</div>;
  }

  if(isPending){
    return <div>Loading...</div>;
  }

  return(
    <>
    <h1>Tanstack Query</h1>
    {data?.name}
    </>
  );
}

export default App
