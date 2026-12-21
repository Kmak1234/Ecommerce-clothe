import { useNavigate } from 'react-router-dom'

export const SearchBar = () => {
  const navigate = useNavigate()

  return (
    <form
      role="search"
      className="wrap flex gap-2 border-t border-line py-3"
      onSubmit={(e) => {
        e.preventDefault()
        const q = String(new FormData(e.currentTarget).get('q')).trim()
        if (q) navigate(`/shop?q=${encodeURIComponent(q)}`)
      }}
    >
      <label htmlFor="search" className="sr-only">
        Search the shop
      </label>
      <input id="search" name="q" type="search" autoFocus autoComplete="off" placeholder="Try wool, black or trousers" className="field" />
      <button type="submit" className="btn">
        Search
      </button>
    </form>
  )
}
