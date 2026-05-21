export function StarRating(current = 0, onChange) {
  const container = document.createElement('div')
  container.className = 'star-rating'

  const update = (val) => {
    container.querySelectorAll('.star').forEach((s, i) => {
      s.classList.toggle('filled', i < val)
    })
  }

  for (let i = 1; i <= 5; i++) {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    star.setAttribute('viewBox', '0 0 24 24')
    star.className = 'star' + (i <= current ? ' filled' : '')
    star.innerHTML = '<polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />'
    star.addEventListener('click', () => {
      const val = i === current ? 0 : i
      update(val)
      if (onChange) onChange(val)
    })
    container.appendChild(star)
  }

  return container
}
