import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchJoke, fetchCategories } from './jokeSlice'
import './App.css'

function App() {
  const [category, setCategory] = useState('')
  const dispatch = useDispatch()

  const joke = useSelector((state) => state.joke.joke)
  const error = useSelector((state) => state.joke.error)
  const loading = useSelector((state) => state.joke.loading)
  const categories = useSelector((state) => state.joke.categories)

  // fetch the valid category list once, on first render
  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  function handleFetch() {
    dispatch(fetchJoke(category))
  }

  function handleChipClick(c) {
    setCategory(c)
    dispatch(fetchJoke(c))
  }

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Chuck Norris Jokes</h1>
        <p className="subtitle">
          Enter a category, or leave it blank for a random one.
        </p>

        <div className="controls">
          <input
            className="input"
            type="text"
            placeholder="e.g. dev, food, movie…"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleFetch()}
          />
          <button className="button" onClick={handleFetch} disabled={loading}>
            {loading ? 'Loading…' : 'Get Joke'}
          </button>
        </div>

        {error && (
          <div className="error">
            <p className="error-text">{error}</p>
            <div className="chips">
              {categories.map((c) => (
                <button
                  key={c}
                  className="chip"
                  onClick={() => handleChipClick(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        {joke && !error && <p className="joke">“{joke}”</p>}
      </div>
    </div>
  )
}

export default App