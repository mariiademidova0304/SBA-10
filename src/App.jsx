import { useState } from 'react'
import './App.css'
import useFetchAPI from './assets/utils/customHooks/useFetchAPI'

function App() {

  const { apiData, loading, error } = useFetchAPI('https://www.themealdb.com/api/json/v1/1/categories.php');

  if(loading) return <p>Loading ...</p>
  if (error) return <p>Error: {error.message}</p>;
  if(apiData === null) return <p>Reloading page</p>

  return (
    <div>
      {JSON.stringify(apiData)}
    </div>
  )
}

export default App
