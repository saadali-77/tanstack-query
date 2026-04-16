import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
export function RRQSuperHero() {
 const queryclient= useQueryClient()
  function Fetcher() {
    return axios.get("http://localhost:4000/superheroes");
    
  }
console.log('fetrcf')
  function Success() {
    console.log("You are successful!");
  }

  const { data, isLoading ,isFetching} = useQuery({
    queryKey: ["heroes"],
    queryFn: Fetcher,
    initialData:()=>{
   const hero=   queryclient.getQueryData('heroes')?.data?.find((hero)=>{
    hero.id===parseInt(hero.id)
   })
   if(hero){
    
   }
    }
    
  });

  if (isLoading ||isFetching) {
    return <h2>loading...</h2>;
  }
console.log({isLoading,isFetching})
  return (
    <>
      <h2>RR Super Heroes</h2>
     
      {data?.data.map((hero) => {
        return <div key={hero.name}>{hero.name}</div>;
      })}
    </>
  );
}
console.log('saad')