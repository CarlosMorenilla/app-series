const CAT_ICONS = { series: '📺', movies: '🎬', books: '📚', games: '🎮' }
const CAT_KEYS = { series: 'series', movies: 'movies', books: 'books', games: 'games' }
const STATUS_LABELS = { completed: 'Completado', in_progress: 'En progreso', wishlist: 'Deseos' }

export function starsHTML(rating) {
  if (!rating) return ''
  return '★'.repeat(rating) + '☆'.repeat(5 - rating)
}

export function ItemCard(item, compact = false) {
  const cover = item.coverUrl
    ? `<img class="card-cover" src="${item.coverUrl}" alt="${item.title}" loading="lazy" />`
    : `<div class="card-cover-placeholder">${CAT_ICONS[item.category]}</div>`

  const stars = item.rating
    ? `<div style="color:#f1c40f;font-size:12px;margin-top:4px">${'★'.repeat(item.rating)}</div>`
    : ''

  if (compact) {
    return `
      <div class="item-card glass-card" data-id="${item.id}" onclick="app.navigate('detail', '${item.id}')">
        ${cover}
        <div class="card-body">
          <div class="card-title">${item.title}</div>
        </div>
      </div>
    `
  }

  return `
    <div class="item-card glass-card" data-id="${item.id}" onclick="app.navigate('detail', '${item.id}')">
      ${cover}
      <div class="card-body">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
          <span class="cat-badge ${item.category}">${CAT_ICONS[item.category]} ${item.category}</span>
          <span class="status-badge ${item.status}">${STATUS_LABELS[item.status]}</span>
        </div>
        <div class="card-title">${item.title}</div>
        ${stars}
      </div>
    </div>
  `
}

export function ItemCardWide(item) {
  const cover = item.coverUrl
    ? `<img class="card-cover" src="${item.coverUrl}" alt="${item.title}" loading="lazy" style="width:60px;aspect-ratio:2/3;border-radius:8px;flex-shrink:0" />`
    : `<div style="width:60px;aspect-ratio:2/3;border-radius:8px;background:rgba(255,255,255,0.04);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">${CAT_ICONS[item.category]}</div>`

  const stars = item.rating
    ? `<div style="color:#f1c40f;font-size:11px;margin-top:2px">${'★'.repeat(item.rating)}</div>`
    : ''

  return `
    <div class="glass-card" style="display:flex;gap:12px;padding:10px;cursor:pointer" data-id="${item.id}" onclick="app.navigate('detail', '${item.id}')">
      ${cover}
      <div style="flex:1;min-width:0">
        <div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${item.title}</div>
        <div style="display:flex;gap:6px;margin-top:4px">
          <span class="status-badge ${item.status}" style="font-size:10px">${STATUS_LABELS[item.status]}</span>
        </div>
        ${stars}
      </div>
    </div>
  `
}
