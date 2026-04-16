import { useQuery } from "@tanstack/react-query"
import axios from "axios"
const fetchuserMail=(email)=>{
  return axios.get(`http://localhost:4000/users/${email}  `)
}

const fetchCourse= (channelId)=>{
  return axios.get(`http://localhost:4000/channels/${channelId}`)
}
export function DependentQueriesPage({email}){
const{data:user}  =useQuery({
  queryKey:['user',email],
  queryFn:()=> fetchuserMail(email)
})
const channelId= user?.data.channelId

useQuery({
  queryKey:['courses',channelId],
  queryFn:()=> fetchCourse(channelId),
  enabled: !!channelId
})
return(<>

<h2>dependent queries</h2>




</>)



}