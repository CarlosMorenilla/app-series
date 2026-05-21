import { store } from '../store.js'
import { NavBar } from '../components/navbar.js'

export function SettingsView() {
  return `
    ${NavBar('Ajustes')}
    <div class="main-content" id="main-content">
      <div class="settings-section">
        <h3>Datos</h3>
        <div class="settings-item glass-card">
          <span class="settings-label">Exportar datos</span>
          <button class="glass-button" onclick="app.exportData()">📥 Exportar</button>
        </div>
        <div class="settings-item glass-card">
          <span class="settings-label">Importar datos</span>
          <button class="glass-button" onclick="document.getElementById('import-file').click()">📤 Importar</button>
          <input type="file" id="import-file" accept=".json" style="display:none" onchange="app.importData(this.files[0])" />
        </div>
      </div>

      <div class="settings-section">
        <h3>APIs</h3>
        <div class="settings-item glass-card">
          <span class="settings-label">OMDB (series/películas)</span>
          <span style="font-size:12px;color:var(--text-secondary)">${'52db9c3'.substring(0, 4)}****</span>
        </div>
        <div class="settings-item glass-card">
          <span class="settings-label">RAWG (juegos)</span>
          <span style="font-size:12px;color:var(--text-secondary)">${'56a825a23d5d4e87adbf6ab93de332ed'.substring(0, 8)}****</span>
        </div>
        <div class="settings-item glass-card">
          <span class="settings-label">OpenLibrary (libros)</span>
          <span style="font-size:12px;color:var(--text-secondary)">Sin key necesaria</span>
        </div>
      </div>

      <div class="settings-section">
        <h3>Acerca de</h3>
        <div class="settings-item glass-card">
          <span class="settings-label">Versión</span>
          <span style="font-size:13px;color:var(--text-secondary)">1.0.0</span>
        </div>
        <div class="settings-item glass-card">
          <span class="settings-label">Datos almacenados</span>
          <span style="font-size:13px;color:var(--text-secondary)">${store.getAll().length} elementos</span>
        </div>
      </div>

      <div style="height:32px"></div>
    </div>
  `
}
