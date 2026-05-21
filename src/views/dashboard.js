import { store } from '../store.js'
import { NavBar } from '../components/navbar.js'
import { ItemCard, ItemCardWide } from '../components/card.js'

const CAT_CONFIG = [
  { key: 'series', icon: '📺', name: 'Series' },
  { key: 'movies', icon: '🎬', name: 'Películas' },
  { key: 'books', icon: '📚', name: 'Libros' },
  { key: 'games', icon: '🎮', name: 'Juegos' },
]

export function DashboardView() {
  const s = store.getStats()
  const recent = store.getAll().slice(0, 6)
  const wishlist = store.getWishlist().slice(0, 4)

  return `
    ${NavBar('MiTrack')}
    <div class="main-content" id="main-content">
      <div class="stats-grid">
        <div class="stat-card glass">
          <div class="stat-value">${s.completed}</div>
          <div class="stat-label">Completados este año</div>
        </div>
        <div class="stat-card glass">
          <div class="stat-value">${s.wishlist}</div>
          <div class="stat-label">En lista de deseos</div>
        </div>
        <div class="stat-card glass">
          <div class="stat-value">${s.inProgress}</div>
          <div class="stat-label">En progreso</div>
        </div>
        <div class="stat-card glass">
          <div class="stat-value">${s.total}</div>
          <div class="stat-label">Total registrado</div>
        </div>
      </div>

      <div class="section-title">Progreso por categoría</div>
      ${CAT_CONFIG.map((cat) => {
        const total = s[cat.key]
        const completed = s['completed' + cat.key.charAt(0).toUpperCase() + cat.key.slice(1)]
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0
        return `
          <div class="cat-section">
            <div class="cat-header">
              <span>${cat.icon} ${cat.name}</span>
              <span class="count">${completed}/${total}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `
      }).join('')}

      <div class="section-title">Últimos añadidos</div>
      <div class="cards-grid">
        ${recent.map((i) => ItemCard(i, true)).join('')}
        ${recent.length === 0 ? '<div class="empty-state glass" style="grid-column:1/-1;padding:32px;margin-top:8px"><div class="empty-icon">🎯</div><h3>¡Empieza tu colección!</h3><p>Añade tu primera serie, película, libro o juego desde el botón +</p></div>' : ''}
      </div>

      ${wishlist.length > 0 ? `
        <div class="section-title">📋 Próximos en la lista</div>
        ${wishlist.map((i) => ItemCardWide(i)).join('')}
      ` : ''}

      <div style="height:24px"></div>
    </div>
  `
}
