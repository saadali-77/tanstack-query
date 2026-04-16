import { useMutation,useQueryClient,useQuery } from "@tanstack/react-query"
import axios from "axios"
const fetchMutate=(newpost)=>{
return axios.post(`https://jsonplaceholder.typicode.com/posts`,{
  method:'post',
  headers:{"Content-type" : "application/json"} ,
  body:JSON.stringify(newpost)
})
}
 export function Mutation(){
   const queryclient= useQueryClient()
   useQuery({
    queryKey:['post'],
    queryFn: ()=> 
      axios.get(`https://jsonplaceholder.typicode.com/posts`)
   })
    
   const {mutate,isError,error,isPending}=  useMutation({
      mutationFn:(newpost)=> fetchMutate(newpost),
      onSuccess:(newpost)=>{
  queryclient.setQueryData(['post'],oldpost=>[...oldpost,newpost])
      }
     })
if(isPending){
  return <h2>loading...</h2>
}
if(isError){
  return <h2>{error.message }</h2>
}

return(<>
<button onClick={()=>mutate({
 "userId": 222,
    "id": 223,
    "title": "i am saad ali.",
    "body": "student of university of education"

})}>add post</button>



</>)

}