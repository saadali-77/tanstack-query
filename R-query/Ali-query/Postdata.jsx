import axios from "axios"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

export function PostData() {

  const queryClient = useQueryClient(); // needed to refresh cache

  function fetcher() {
    return axios.get("http://localhost:4000/friends");
  }

  function fercherPost(newpost) {
    return axios.post("http://localhost:4000/friends", newpost);
  }

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["heroes"],
    queryFn: fetcher,
    
  });

  const { mutate } = useMutation({
    mutationFn: (newpost) => fercherPost(newpost),
    onSuccess: () => {
      // refresh data after successful post
      queryClient.invalidateQueries(["heroes"]);
      refetch(); // manual because enabled:false
    },
  });

  if (isLoading) return <h2>loading...</h2>;
  if (isError) return <h2>{error.message}</h2>;

  return (
    <>
      <h2>posting data</h2>

      

      <button
        onClick={() =>
          mutate({
            id: "10",
            name: "sadique egg",
          })
        }
      >
        post data
      </button>

      {data?.data?.map((hero,index) => (
        <div key={index}>
          <h2>{hero.name}</h2>
        </div>
      ))}
    </>
  );
}
