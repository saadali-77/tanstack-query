import { useQuery } from "@tanstack/react-query";
import axios from "axios";


export const useRQSuper=(onSuccess,onError)=>{
    return  useQuery({
    queryKey: ['heroes'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:4000/superheroes');
      return res.data;
    },

    enabled:true ,    // Only fetch when button clicked
    onSuccess,          // ✔ Correct spelling
    onError,             // ✔ Correct position
    //select:(data)=>{
      //const RQSuper= data.map((hero)=> hero.name)
      //return RQSuper
   // }
 });




}