/*import { useState, useRef } from 'react'
import { useQueries } from '@tanstack/react-query'
import axios from 'axios'

const fetchColors = pageNumber => {
  return axios.get(`http://localhost:4000/colors?_limit=2&_page=${pageNumber}`)
}

export const PaginatedQueriesPage = () => {
  const [pageNumber, setPageNumber] = useState(1)
  const limit = 2
  // Use a ref to persist totalPages across different queries
  const totalPagesRef = useRef(1)

  const { isLoading, isError, error, data, isFetching } = useQueries({
    queryKey: ['colors', pageNumber],
    queryFn: () => fetchColors(pageNumber),
    
    placeholderData: (previousData) => previousData
  })

  if (isLoading) return <h2>Loading...</h2>
  if (isError) return <h2>{error.message}</h2>

  const items = data?.data ?? []
  const totalCount = Number(data?.headers?.['x-total-count'] ?? 0)

  // Update the ref with the total pages from the *new* fetch results when available
  if (totalCount > 0) {
    //totalPagesRef.current = Math.ceil(totalCount / limit)
  }
  
  // Use the ref value for calculations
  //const totalPages = totalPagesRef.current

  const goPrev = () => setPageNumber(p => Math.max(1, p - 1))
  // Use the ref value in goNext as well
  const goNext = () => setPageNumber(p => Math.min(totalPages, p + 1))

  return (
    <>
      <div>
        {items.map(color => (
          <div key={color.id}>
            <h2>{color.id}. {color.label}</h2>
          </div>
        ))}
      </div>

      <div>
        <button type="button" onClick={goPrev} disabled={pageNumber === 1}>
          Prev Page
        </button>

        <button type="button" onClick={goNext} disabled={pageNumber >= totalPages}>
          Next Page
        </button>
      </div>

      {isFetching && 'Loading'}

      <div style={{ marginTop: 8 }}>
        Page {pageNumber} / {totalPages}
      </div>
    </>
  )
}*/
