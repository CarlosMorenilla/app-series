export function NavBar(title) {
  return `
    <div class="navbar glass" style="border-radius:0 0 20px 20px;margin:-16px -16px 16px;padding:calc(var(--safe-top) + 12px) 20px 12px">
      <span class="navbar-title">${title}</span>
    </div>
  `
}
