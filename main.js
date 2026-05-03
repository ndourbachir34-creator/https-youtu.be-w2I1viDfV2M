/**
 * main.js — Point d'entrée et gestion des événements
 * Générateur de CV IAM BIG2 — M. MBOUP
 */

// ============================================================
//  INITIALISATION
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Charger les données sauvegardées
  const loaded = loadFromStorage();
  if (loaded) {
    syncDataToForm();
    renderAllLists();
  }

  // 2. Premier rendu du CV
  renderCV();

  // 3. Attacher tous les événements
  attachEvents();
});

// ============================================================
//  ÉVÉNEMENTS
// ============================================================

function attachEvents() {

  // --- Champs texte : mise à jour en temps réel ---
  const champsInfos = ['nom', 'poste', 'email', 'tel', 'motdepasse', 'adresse', 'resume'];
  champsInfos.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      syncFormToData();
      validateAll();
      saveToStorage();
      renderCV();
    });
  });

  // --- Onglets ---
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.target.getAttribute('data-tab');
      switchTab(tab, e.target);
    });
  });

  // --- Boutons "Ajouter" ---
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const section = btn.getAttribute('data-section');
      const success = addEntry(section);
      if (success) {
        renderList(section);
        renderCV();
      }
    });
  });

  // --- Suppression (délégation d'événements) ---
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-del')) {
      const section = e.target.getAttribute('data-section');
      const index   = parseInt(e.target.getAttribute('data-index'));
      deleteEntry(section, index);
      renderList(section);
      renderCV();
    }
  });

  // --- Changement de modèle ---
  document.getElementById('modele').addEventListener('change', () => {
    renderCV();
  });

  // --- Export PDF ---
  document.getElementById('btn-export').addEventListener('click', () => {
    exportPDF();
  });

  // --- Touches Entrée dans les champs d'ajout ---
  const addOnEnter = [
    { inputId: 'f-annee',    section: 'formations'  },
    { inputId: 'e-desc',     section: 'experiences' },
    { inputId: 'c-comp',     section: 'competences' },
    { inputId: 'i-interet',  section: 'interets'    }
  ];

  addOnEnter.forEach(({ inputId, section }) => {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const success = addEntry(section);
        if (success) {
          renderList(section);
          renderCV();
        }
      }
    });
  });
}
