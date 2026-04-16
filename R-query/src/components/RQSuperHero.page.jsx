import { useParams } from "react-router-dom"
import { useSuperHeroData } from "./hooks/useSuperHeroData"

 export const RQSuperHeroPage= ()=>{
  const {heroId} =  useParams()
 const {isError,isLoading,data,error}   = useSuperHeroData(heroId)
if(isLoading){
  return <h2>loading ...</h2>
}
if(isError){
  return <h2>{error.message}</h2>
}

return(<>
{data?.data.name} - {data?.data.alt}


</>)
}