import { store } from '../store.js'
import { NavBar } from '../components/navbar.js'
import { ItemCardWide } from '../components/card.js'

export function WishlistView() {
  const items = store.getWishlist()
  const byCategory = { series: [], movies: [], books: [], games: [] }
  items.forEach((i) => { if (byCategory[i.category]) byCategory[i.category].push(i) })

  const CAT_NAMES = { series: '📺 Series', movies: '🎬 Películas', books: '📚 Libros', games: '🎮 Juegos' }
  const hasItems = items.length > 0

  return `
    ${NavBar('Lista de Deseos')}
    <div class="main-content" id="main-content">
      ${!hasItems ? `
        <div class="empty-state glass" style="padding:48px">
          <div class="empty-icon">⭐</div>
          <h3>Lista de deseos vacía</h3>
          <p>Añade contenido que quieras ver, leer o jugar en el futuro</p>
        </div>
      ` : `
        <div style="margin-bottom:12px;font-size:13px;color:var(--text-secondary)">
          ${items.length} ${items.length === 1 ? 'pendiente' : 'pendientes'}
        </div>
        ${Object.entries(byCategory).filter(([, v]) => v.length > 0).map(([cat, catItems]) => `
          <div class="section-title">${CAT_NAMES[cat]} (${catItems.length})</div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
            ${catItems.map((i) => ItemCardWide(i)).join('')}
          </div>
        `).join('')}
      `}
      <div style="height:24px"></div>
    </div>
  `
}
