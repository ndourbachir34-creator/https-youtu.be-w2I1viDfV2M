/**
 * data.js — Gestion des données et localStorage
 * Générateur de CV IAM BIG2 — M. MBOUP
 */

// Structure de données principale
const cvData = {
  nom: '',
  poste: '',
  email: '',
  tel: '',
  adresse: '',
  resume: '',
  motdepasse: '',
  formations: [],
  experiences: [],
  competences: [],
  interets: []
};

const STORAGE_KEY = 'iam_cv_data';

/**
 * Sauvegarde les données dans le localStorage
 */
function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
    showSavedNotice();
  } catch (e) {
    console.error('Erreur de sauvegarde localStorage :', e);
  }
}

/**
 * Charge les données depuis le localStorage
 * @returns {boolean} true si des données ont été trouvées
 */
function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return false;

    const parsed = JSON.parse(saved);
    Object.assign(cvData, parsed);
    return true;
  } catch (e) {
    console.error('Erreur de chargement localStorage :', e);
    return false;
  }
}

/**
 * Supprime toutes les données sauvegardées
 */
function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Affiche la notification "Sauvegardé"
 */
function showSavedNotice() {
  const notice = document.getElementById('saved-notice');
  if (!notice) return;
  notice.classList.add('show');
  setTimeout(() => notice.classList.remove('show'), 2000);
}

/**
 * Met à jour cvData depuis les champs du formulaire
 */
function syncFormToData() {
  cvData.nom        = document.getElementById('nom').value.trim();
  cvData.poste      = document.getElementById('poste').value.trim();
  cvData.email      = document.getElementById('email').value.trim();
  cvData.tel        = document.getElementById('tel').value.trim();
  cvData.adresse    = document.getElementById('adresse').value.trim();
  cvData.resume     = document.getElementById('resume').value.trim();
  cvData.motdepasse = document.getElementById('motdepasse').value;
}

/**
 * Remplit les champs du formulaire depuis cvData
 */
function syncDataToForm() {
  document.getElementById('nom').value        = cvData.nom        || '';
  document.getElementById('poste').value      = cvData.poste      || '';
  document.getElementById('email').value      = cvData.email      || '';
  document.getElementById('tel').value        = cvData.tel        || '';
  document.getElementById('adresse').value    = cvData.adresse    || '';
  document.getElementById('resume').value     = cvData.resume     || '';
  // mot de passe non restauré pour la sécurité
}

/**
 * Ajoute une entrée dans une section
 * @param {string} section - 'formations' | 'experiences' | 'competences' | 'interets'
 * @returns {boolean} succès
 */
function addEntry(section) {
  let entry = null;

  if (section === 'formations') {
    const diplome = document.getElementById('f-diplome').value.trim();
    if (!diplome) { alert('Veuillez entrer un diplôme.'); return false; }
    entry = {
      diplome,
      ecole : document.getElementById('f-ecole').value.trim(),
      annee : document.getElementById('f-annee').value.trim()
    };
    document.getElementById('f-diplome').value = '';
    document.getElementById('f-ecole').value   = '';
    document.getElementById('f-annee').value   = '';

  } else if (section === 'experiences') {
    const poste = document.getElementById('e-poste').value.trim();
    if (!poste) { alert('Veuillez entrer un poste.'); return false; }
    entry = {
      poste,
      entreprise : document.getElementById('e-entreprise').value.trim(),
      periode    : document.getElementById('e-periode').value.trim(),
      desc       : document.getElementById('e-desc').value.trim()
    };
    document.getElementById('e-poste').value      = '';
    document.getElementById('e-entreprise').value = '';
    document.getElementById('e-periode').value    = '';
    document.getElementById('e-desc').value       = '';

  } else if (section === 'competences') {
    const nom = document.getElementById('c-comp').value.trim();
    if (!nom) { alert('Veuillez entrer une compétence.'); return false; }
    entry = { nom };
    document.getElementById('c-comp').value = '';

  } else if (section === 'interets') {
    const nom = document.getElementById('i-interet').value.trim();
    if (!nom) { alert('Veuillez entrer un centre d\'intérêt.'); return false; }
    entry = { nom };
    document.getElementById('i-interet').value = '';
  }

  if (entry) {
    cvData[section].push(entry);
    saveToStorage();
    return true;
  }
  return false;
}

/**
 * Supprime une entrée d'une section par index
 * @param {string} section
 * @param {number} index
 */
function deleteEntry(section, index) {
  if (index >= 0 && index < cvData[section].length) {
    cvData[section].splice(index, 1);
    saveToStorage();
  }
}
