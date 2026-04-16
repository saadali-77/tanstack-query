import { Link } from "react-router-dom";

import { useRQSuper } from "./hooks/useRQ";

//import { useQuery } from "@tanstack/react-query"
//import axios from 'axios'


export const RQSuperHeroesPage = () => {

  const onSuccess = (data) => {
    console.log('You are successful');
    console.log('Fetched Data:', data);
  }

  const onError = (error) => {
    console.log('Something went wrong:', error.message);
  }

  const {data,isError,error,isFetching,refetch,isLoading} = useRQSuper(onSuccess,onError)

  if ( isFetching || isLoading) {
    return <h2>Loading...</h2>;
  }
console.log({isLoading,isFetching,data})
  if (isError) {
    return <h2>{error.message}</h2>;
  }

  return (
    <ul>
      <button onClick={refetch}>Add Heroes</button>
    {data?.map((hero)=>{
      return <div key={hero.id}> 
      <Link to={`/rq-super-heroes/${hero.id}`} > {hero.name}</Link>
      </div>
    })}
      
    </ul>
  );
};
