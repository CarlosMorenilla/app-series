import { store } from '../store.js'
import { NavBar } from '../components/navbar.js'
import { StarRating } from '../components/star-rating.js'
import { showModal, closeModal } from '../components/modal.js'
import { coverAPI } from '../api.js'

const CAT_ICONS = { series: '📺', movies: '🎬', books: '📚', games: '🎮' }
const STATUS_LABELS = { completed: 'Completado', in_progress: 'En progreso', wishlist: 'Deseos' }

function showEditForm(item) {
  let rating = item.rating || 0
  let coverUrl = item.coverUrl || ''

  const ratingContainer = document.createElement('div')
  const starRating = StarRating(rating, (val) => { rating = val })

  showModal(`
    <h2 style="font-size:20px;font-weight:700;margin-bottom:20px">Editar</h2>
    <div class="form-group">
      <label>Título</label>
      <input class="glass-input" id="edit-title" type="text" value="${item.title.replace(/"/g, '&quot;')}" />
    </div>
    <div class="form-group">
      <label>Categoría</label>
      <select class="glass-input glass-select" id="edit-category">
        <option value="series" ${item.category === 'series' ? 'selected' : ''}>📺 Serie</option>
        <option value="movies" ${item.category === 'movies' ? 'selected' : ''}>🎬 Película</option>
        <option value="books" ${item.category === 'books' ? 'selected' : ''}>📚 Libro</option>
        <option value="games" ${item.category === 'games' ? 'selected' : ''}>🎮 Juego</option>
      </select>
    </div>
    <div class="form-group">
      <label>Estado</label>
      <select class="glass-input glass-select" id="edit-status">
        <option value="completed" ${item.status === 'completed' ? 'selected' : ''}>Completado</option>
        <option value="in_progress" ${item.status === 'in_progress' ? 'selected' : ''}>En progreso</option>
        <option value="wishlist" ${item.status === 'wishlist' ? 'selected' : ''}>Lista de deseos</option>
      </select>
    </div>
    <div class="form-group">
      <label>Valoración</label>
      <div id="star-rating-edit"></div>
    </div>
    <div class="form-group">
      <label>Reseña</label>
      <textarea class="glass-input" id="edit-review" rows="3">${item.review || ''}</textarea>
    </div>
    <div class="form-group">
      <label>URL de carátula (opcional)</label>
      <input class="glass-input" id="edit-cover" type="text" value="${coverUrl}" placeholder="O se buscará automática" />
    </div>
    <div class="form-actions">
      <button class="glass-button btn-secondary" onclick="app.closeModal()">Cancelar</button>
      <button class="glass-button" id="btn-save-edit">Guardar</button>
    </div>
  `)

  document.getElementById('star-rating-edit').appendChild(starRating)

  document.getElementById('btn-save-edit').addEventListener('click', async () => {
    const title = document.getElementById('edit-title').value.trim()
    if (!title) return

    const category = document.getElementById('edit-category').value
    const status = document.getElementById('edit-status').value
    const review = document.getElementById('edit-review').value.trim()
    const manualCover = document.getElementById('edit-cover').value.trim()

    let finalCover = manualCover || null
    if (!manualCover && title.toLowerCase() !== item.title.toLowerCase()) {
      finalCover = await coverAPI.search(category, title) || item.coverUrl
    }

    store.update(item.id, { title, category, status, rating, review, coverUrl: finalCover })
    closeModal()
    app.render()
  })
}

export function DetailView(id) {
  const item = store.getById(id)

  if (!item) {
    return `
      ${NavBar('Detalle')}
      <div class="main-content">
        <div class="empty-state"><h3>Elemento no encontrado</h3></div>
      </div>
    `
  }

  const cover = item.coverUrl
    ? `<img class="detail-cover glass" src="${item.coverUrl}" alt="${item.title}" />`
    : `<div class="detail-cover glass" style="display:flex;align-items:center;justify-content:center;font-size:80px">${CAT_ICONS[item.category]}</div>`

  const stars = item.rating
    ? `<div style="color:#f1c40f;font-size:22px;margin-top:8px">${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</div>`
    : '<div style="color:var(--text-secondary);font-size:14px;margin-top:8px">Sin valorar</div>'

  const dateAdded = new Date(item.dateAdded).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })

  return `
    ${NavBar('Detalle')}
    <div class="main-content" id="main-content">
      ${cover}

      <div class="detail-header">
        <h1>${item.title}</h1>
        <div class="detail-meta">
          <span class="cat-badge ${item.category}">${CAT_ICONS[item.category]} ${item.category}</span>
          <span class="status-badge ${item.status}">${STATUS_LABELS[item.status]}</span>
        </div>
        ${stars}
      </div>

      <div class="detail-section">
        <h3>Información</h3>
        <div style="font-size:14px;color:var(--text-secondary)">
          Añadido el ${dateAdded}
          ${item.yearCompleted ? `<br>Año de finalización: ${item.yearCompleted}` : ''}
        </div>
      </div>

      ${item.review ? `
        <div class="detail-section">
          <h3>Reseña</h3>
          <div class="detail-review">${item.review}</div>
        </div>
      ` : ''}

      <div class="detail-actions">
        <button class="glass-button" onclick="app.editItem('${id}')">✏️ Editar</button>
        <button class="glass-button btn-danger" onclick="app.deleteItem('${id}')">🗑️ Eliminar</button>
      </div>

      <div style="height:24px"></div>
    </div>
  `
}
