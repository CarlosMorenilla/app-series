const STORAGE_KEY = 'mitrack_data'

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function save(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const store = {
  getAll() {
    return load()
  },

  getById(id) {
    return load().find((i) => i.id === id) || null
  },

  add(data) {
    const items = load()
    const item = {
      id: uid(),
      title: data.title.trim(),
      category: data.category,
      status: data.status || 'wishlist',
      rating: data.rating || null,
      review: data.review || '',
      coverUrl: data.coverUrl || null,
      yearCompleted: data.status === 'completed' ? new Date().getFullYear() : null,
      dateAdded: new Date().toISOString(),
      dateCompleted: data.status === 'completed' ? new Date().toISOString() : null,
    }
    items.unshift(item)
    save(items)
    return item
  },

  update(id, data) {
    const items = load()
    const idx = items.findIndex((i) => i.id === id)
    if (idx === -1) return null
    const item = items[idx]
    if (data.title !== undefined) item.title = data.title.trim()
    if (data.category !== undefined) item.category = data.category
    if (data.status !== undefined) {
      item.status = data.status
      if (data.status === 'completed') {
        item.yearCompleted = new Date().getFullYear()
        item.dateCompleted = new Date().toISOString()
      } else {
        item.yearCompleted = null
        item.dateCompleted = null
      }
    }
    if (data.rating !== undefined) item.rating = data.rating
    if (data.review !== undefined) item.review = data.review
    if (data.coverUrl !== undefined) item.coverUrl = data.coverUrl
    items[idx] = item
    save(items)
    return item
  },

  remove(id) {
    const items = load().filter((i) => i.id !== id)
    save(items)
  },

  getByCategory(cat) {
    return load().filter((i) => i.category === cat)
  },

  getByStatus(status) {
    return load().filter((i) => i.status === status)
  },

  getWishlist() {
    return load().filter((i) => i.status === 'wishlist')
  },

  getCompleted(year) {
    const y = year || new Date().getFullYear()
    return load().filter((i) => i.status === 'completed' && i.yearCompleted === y)
  },

  getStats(year) {
    const all = load()
    const y = year || new Date().getFullYear()
    const completed = all.filter((i) => i.status === 'completed' && i.yearCompleted === y)
    const inProgress = all.filter((i) => i.status === 'in_progress')
    const wishlist = all.filter((i) => i.status === 'wishlist')
    return {
      total: all.length,
      completed: completed.length,
      inProgress: inProgress.length,
      wishlist: wishlist.length,
      series: all.filter((i) => i.category === 'series').length,
      movies: all.filter((i) => i.category === 'movies').length,
      books: all.filter((i) => i.category === 'books').length,
      games: all.filter((i) => i.category === 'games').length,
      completedSeries: completed.filter((i) => i.category === 'series').length,
      completedMovies: completed.filter((i) => i.category === 'movies').length,
      completedBooks: completed.filter((i) => i.category === 'books').length,
      completedGames: completed.filter((i) => i.category === 'games').length,
    }
  },

  search(query) {
    const q = query.toLowerCase().trim()
    if (!q) return load()
    return load().filter(
      (i) =>
        i.title.toLowerCase().includes(q) || (i.review && i.review.toLowerCase().includes(q))
    )
  },

  exportData() {
    const data = load()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mitrack-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  },

  importData(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result)
          if (!Array.isArray(data)) throw new Error('Invalid format')
          save(data)
          resolve(data.length)
        } catch {
          reject(new Error('El archivo no tiene un formato válido'))
        }
      }
      reader.onerror = () => reject(new Error('Error al leer el archivo'))
      reader.readAsText(file)
    })
  },

  getYears() {
    const years = new Set()
    load().forEach((i) => {
      if (i.yearCompleted) years.add(i.yearCompleted)
    })
    return [...years].sort((a, b) => b - a)
  },
}
