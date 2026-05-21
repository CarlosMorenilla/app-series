const OMDB_KEY = '52db9c3'
const RAWG_KEY = '56a825a23d5d4e87adbf6ab93de332ed'

async function fetchJSON(url) {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export const coverAPI = {
  async searchSeries(query) {
    const data = await fetchJSON(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${encodeURIComponent(query)}&type=series`)
    if (data && data.Search && data.Search.length > 0) {
      const detail = await fetchJSON(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${data.Search[0].imdbID}`)
      return detail && detail.Poster && detail.Poster !== 'N/A' ? detail.Poster : null
    }
    return null
  },

  async searchMovie(query) {
    const data = await fetchJSON(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&s=${encodeURIComponent(query)}&type=movie`)
    if (data && data.Search && data.Search.length > 0) {
      const detail = await fetchJSON(`https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${data.Search[0].imdbID}`)
      return detail && detail.Poster && detail.Poster !== 'N/A' ? detail.Poster : null
    }
    return null
  },

  async searchBook(query) {
    const data = await fetchJSON(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=1`)
    if (data && data.docs && data.docs.length > 0) {
      const coverId = data.docs[0].cover_i
      if (coverId) return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    }
    return null
  },

  async searchGame(query) {
    const data = await fetchJSON(`https://api.rawg.io/api/games?key=${RAWG_KEY}&search=${encodeURIComponent(query)}&page_size=1`)
    if (data && data.results && data.results.length > 0) {
      const game = data.results[0]
      if (game.background_image) return game.background_image
    }
    return null
  },

  async search(category, query) {
    switch (category) {
      case 'series': return this.searchSeries(query)
      case 'movies': return this.searchMovie(query)
      case 'books': return this.searchBook(query)
      case 'games': return this.searchGame(query)
      default: return null
    }
  }
}
