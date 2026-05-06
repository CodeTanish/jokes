import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [fetchData, setFetchData] = useState([])

  useEffect(() => {
    async function fetchData() {
      const data = await fetch("https://api.freeapi.app/api/v1/public/randomjokes")
      const response = await data.json()

      setFetchData(response.data.data)
    }

    fetchData()
  }, [])

  return (
    <div className="app">
      <div className="title">hello</div>

      <div className="jokes-container">
        {fetchData.map((item) => (
          <div
            key={item.id}
            className="joke-card"
          >
            <p className="joke-content">{item.content}</p>

            <div className="categories">
              {item.categories.map((data, idx) => (
                <p key={idx} className="category-tag">{data}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App