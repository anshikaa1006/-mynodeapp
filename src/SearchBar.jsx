import { Search, X } from 'lucide-react'
import './styles/search-bar.css'

export default function SearchBar({ query, onQueryChange }) {
  return (
    <label className="search-bar">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search here..."
        aria-label="Search your workspace"
      />
      {query && (
        <button className="search-bar__clear" type="button" onClick={() => onQueryChange('')} aria-label="Clear search">
          <X size={15} />
        </button>
      )}
      {!query && <kbd className="search-bar__shortcut">⌘ K</kbd>}
    </label>
  )
}
