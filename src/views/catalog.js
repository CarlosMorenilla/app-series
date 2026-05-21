import { store } from '../store.js'
import { NavBar } from '../components/navbar.js'
import { ItemCard } from '../components/card.js'

const CATEGORIES = [
  { key: 'all', icon: '📋', name: 'Todo' },
  { key: 'series', icon: '📺', name: 'Series' },
  { key: 'movies', icon: '🎬', name: 'Películas' },
  { key: 'books', icon: '📚', name: 'Libros' },
  { key: 'games', icon: '🎮', name: 'Juegos' },
]

const STATUSES = [
  { key: 'all', name: 'Todos' },
  { key: 'completed', name: 'Completado' },
  { key: 'in_progress', name: 'En progreso' },
  { key: 'wishlist', name: 'Deseos' },
]

export function CatalogView() {
  const all = store.getAll()
  const currentCat = app._filters?.category || 'all'
  const currentStatus = app._filters?.status || 'all'
  const query = app._filters?.query || ''

  let filtered = query ? store.search(query) : all
  if (currentCat !== 'all') filtered = filtered.filter((i) => i.category === currentCat)
  if (currentStatus !== 'all') filtered = filtered.filter((i) => i.status === currentStatus)

  return `
    ${NavBar('Catálogo')}
    <div class="main-content" id="main-content">
      <div class="search-bar">
        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <input class="glass-input" type="text" placeholder="Buscar..." value="${query}" oninput="app.search(this.value)" />
      </div>

      <div class="filters-row">
        ${CATEGORIES.map(
          (c) =>
            `<button class="filter-chip ${currentCat === c.key ? 'active' : ''}" onclick="app.filter('category','${c.key}')">${c.icon} ${c.name}</button>`
        ).join('')}
      </div>
      <div class="filters-row" style="margin-bottom:16px">
        ${STATUSES.map(
          (s) =>
            `<button class="filter-chip ${currentStatus === s.key ? 'active' : ''}" onclick="app.filter('status','${s.key}')">${s.name}</button>`
        ).join('')}
      </div>

      <div style="margin-bottom:12px;font-size:13px;color:var(--text-secondary)">
        ${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}
      </div>

      <div class="cards-grid">
        ${filtered.map((i) => ItemCard(i)).join('')}
        ${filtered.length === 0 ? `<div class="empty-state glass" style="grid-column:1/-1;padding:32px"><div class="empty-icon">🔍</div><h3>Sin resultados</h3><p>${query ? 'Prueba con otro término de búsqueda' : 'Añade contenido desde el botón +'}</p></div>` : ''}
      </div>

      <div style="height:24px"></div>
    </div>
  `
}
