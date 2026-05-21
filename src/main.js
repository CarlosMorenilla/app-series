import { store } from './store.js'
import { coverAPI } from './api.js'
import { DashboardView } from './views/dashboard.js'
import { CatalogView } from './views/catalog.js'
import { DetailView } from './views/item-detail.js'
import { WishlistView } from './views/wishlist.js'
import { SettingsView } from './views/settings.js'
import { showModal, closeModal } from './components/modal.js'
import { StarRating } from './components/star-rating.js'

function toast(msg) {
  const existing = document.querySelector('.toast')
  if (existing) existing.remove()
  const el = document.createElement('div')
  el.className = 'toast'
  el.textContent = msg
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 3000)
}

const views = {
  dashboard: DashboardView,
  catalog: CatalogView,
  detail: (id) => DetailView(id),
  wishlist: WishlistView,
  settings: SettingsView,
}

let currentView = 'dashboard'
let currentParams = null

window.app = {
  _filters: {},

  navigate(view, param) {
    currentView = view
    currentParams = param || null
    if (view === 'dashboard' || view === 'catalog') {
      this._filters = {}
    }
    this.render()
  },

  render() {
    const root = document.getElementById('app')
    const viewFn = views[currentView]
    if (!viewFn) return

    const html = typeof viewFn === 'function' ? (currentParams ? viewFn(currentParams) : viewFn()) : viewFn
    root.innerHTML = html + this.bottomNav()

    this._bindNav()
    if (currentView === 'detail' && currentParams) {
      this._bindDetail(currentParams)
    }
  },

  bottomNav() {
    const items = [
      { id: 'dashboard', icon: '<svg viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>', label: 'Inicio' },
      { id: 'catalog', icon: '<svg viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>', label: 'Catálogo' },
      { id: 'add', icon: '<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>', label: 'Añadir', action: true },
      { id: 'wishlist', icon: '<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>', label: 'Deseos' },
      { id: 'settings', icon: '<svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>', label: 'Ajustes' },
    ]

    return `
      <div class="bottom-nav">
        ${items
          .map(
            (item) =>
              item.id === 'add'
                ? `<button class="nav-item" onclick="app.showAddForm()" style="color:var(--accent)">${item.icon}<span>${item.label}</span></button>`
                : `<button class="nav-item ${currentView === item.id ? 'active' : ''}" onclick="app.navigate('${item.id}')">${item.icon}<span>${item.label}</span></button>`
          )
          .join('')}
      </div>
    `
  },

  _bindNav() {
    const content = document.getElementById('main-content')
    if (content) {
      content.addEventListener('scroll', () => {}, { passive: true })
    }
  },

  _bindDetail(id) {
    window.app._editItemId = id
  },

  editItem(id) {
    const item = store.getById(id)
    if (!item) return

    let rating = item.rating || 0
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
        <input class="glass-input" id="edit-cover" type="text" value="${item.coverUrl || ''}" placeholder="Se buscará automática si se deja vacío" />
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
      if (!manualCover) {
        finalCover = await coverAPI.search(category, title) || item.coverUrl
      }

      store.update(id, { title, category, status, rating, review, coverUrl: finalCover })
      closeModal()
      toast('Actualizado correctamente')
      app.render()
    })
  },

  deleteItem(id) {
    showModal(`
      <h2 style="font-size:20px;font-weight:700;margin-bottom:8px">¿Eliminar?</h2>
      <p style="color:var(--text-secondary);margin-bottom:20px;font-size:14px">Esta acción no se puede deshacer.</p>
      <div class="form-actions">
        <button class="glass-button btn-secondary" onclick="app.closeModal()">Cancelar</button>
        <button class="glass-button btn-danger" id="btn-confirm-delete" style="border:none;font-family:inherit">Eliminar</button>
      </div>
    `)
    document.getElementById('btn-confirm-delete').addEventListener('click', () => {
      store.remove(id)
      closeModal()
      toast('Eliminado correctamente')
      app.navigate('dashboard')
    })
  },

  showAddForm() {
    let rating = 0
    let searching = false
    let coverUrl = null

    const ratingContainer = document.createElement('div')
    const starRating = StarRating(0, (val) => { rating = val })

    showModal(`
      <h2 style="font-size:20px;font-weight:700;margin-bottom:20px">Añadir nuevo</h2>
      <div class="form-group">
        <label>Título</label>
        <input class="glass-input" id="add-title" type="text" placeholder="Ej: The Last of Us" />
        <div style="font-size:11px;color:var(--text-secondary);margin-top:4px">La carátula se buscará automáticamente</div>
      </div>
      <div class="form-group">
        <label>Categoría</label>
        <select class="glass-input glass-select" id="add-category">
          <option value="series">📺 Serie</option>
          <option value="movies">🎬 Película</option>
          <option value="books">📚 Libro</option>
          <option value="games">🎮 Juego</option>
        </select>
      </div>
      <div class="form-group">
        <label>Estado</label>
        <select class="glass-input glass-select" id="add-status">
          <option value="completed">Completado</option>
          <option value="in_progress">En progreso</option>
          <option value="wishlist" selected>Lista de deseos</option>
        </select>
      </div>
      <div class="form-group">
        <label>Valoración</label>
        <div id="star-rating-add"></div>
      </div>
      <div class="form-group">
        <label>Reseña (opcional)</label>
        <textarea class="glass-input" id="add-review" rows="3" placeholder="Tu opinión..."></textarea>
      </div>
      <div id="add-cover-preview" style="display:none;margin-bottom:12px">
        <img id="add-cover-img" style="width:80px;height:120px;object-fit:cover;border-radius:8px" />
      </div>
      <div class="form-actions">
        <button class="glass-button btn-secondary" onclick="app.closeModal()">Cancelar</button>
        <button class="glass-button" id="btn-save-add">Guardar</button>
      </div>
    `)

    document.getElementById('star-rating-add').appendChild(starRating)

    let searchTimeout
    document.getElementById('add-title').addEventListener('input', (e) => {
      clearTimeout(searchTimeout)
      const q = e.target.value.trim()
      if (q.length < 3) return
      const cat = document.getElementById('add-category').value
      searchTimeout = setTimeout(async () => {
        if (searching) return
        searching = true
        const url = await coverAPI.search(cat, q)
        searching = false
        if (url) {
          coverUrl = url
          const preview = document.getElementById('add-cover-preview')
          const img = document.getElementById('add-cover-img')
          preview.style.display = 'block'
          img.src = url
        }
      }, 500)
    })

    document.getElementById('btn-save-add').addEventListener('click', async () => {
      const title = document.getElementById('add-title').value.trim()
      if (!title) { toast('Escribe un título'); return }

      const category = document.getElementById('add-category').value
      const status = document.getElementById('add-status').value
      const review = document.getElementById('add-review').value.trim()

      if (!coverUrl && !searching) {
        coverUrl = await coverAPI.search(category, title)
      }

      store.add({ title, category, status, rating, review, coverUrl })
      closeModal()
      toast('Añadido correctamente')
      app.render()
    })
  },

  search(query) {
    this._filters.query = query
    this.render()
  },

  filter(type, value) {
    this._filters[type] = value
    this.render()
  },

  closeModal() {
    closeModal()
  },

  exportData() {
    store.exportData()
    toast('Datos exportados')
  },

  importData(file) {
    store.importData(file).then((count) => {
      toast(`Importados ${count} elementos`)
      app.render()
    }).catch((err) => {
      toast(err.message)
    })
  },
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
  })
}

app.render()
