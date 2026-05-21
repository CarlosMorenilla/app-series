export function showModal(html) {
  const existing = document.querySelector('.modal-overlay')
  if (existing) existing.remove()

  const overlay = document.createElement('div')
  overlay.className = 'modal-overlay'
  overlay.innerHTML = `
    <div class="modal-content glass">
      <div class="modal-handle"></div>
      ${html}
    </div>
  `
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal()
  })
  document.body.appendChild(overlay)
}

export function closeModal() {
  const el = document.querySelector('.modal-overlay')
  if (el) el.remove()
}
