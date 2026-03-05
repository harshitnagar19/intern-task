import React, { useEffect } from 'react'
import "./dashboard.scss"
const SearchProduct = ({search , setSearch ,getProductsHandle,setPage ,setProducts ,setHasMore}:any) => {

  //   useEffect(()=>{
  //   const timer = setTimeout(() => {
  //     setProducts([]);
  //        setHasMore(true)
  //   setPage(1)
  //     getProductsHandle(1,search)
  //   }, 500);
  //   return ()=> clearTimeout(timer)
  // },[search])

  return (
      <input 
      className='search-inp'
        type="text" 
        placeholder="search" 
        value={search}
        onChange={(e)=>{
          // setProducts([])
          setPage(1)
          setHasMore(true)
          setSearch(e.target.value)
        }}
        />
  )
}

export default SearchProduct
