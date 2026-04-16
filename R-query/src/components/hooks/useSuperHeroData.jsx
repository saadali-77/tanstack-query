import { useQuery,useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const fetchSuperHero = (heroId) => {
  return axios.get(`http://localhost:4000/superheroes/${heroId}`);
};

export const useSuperHeroData = (heroId) => {
 const queryclient =useQueryClient()
 return useQuery({
    queryKey: ['super-Hero', heroId],
    queryFn: () => fetchSuperHero(heroId),
    enabled:!!heroId,
    initialData:()=>{
  const hero   = queryclient.getQueryData('super-Hero')?.da
    }
 
 
  })

};

