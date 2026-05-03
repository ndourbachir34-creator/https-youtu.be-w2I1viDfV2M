/**
 * ui.js — Manipulation de l'interface (DOM)
 * Générateur de CV IAM BIG2 — M. MBOUP
 */

// ============================================================
//  ONGLETS
// ============================================================

/**
 * Active un onglet et masque les autres
 * @param {string} tabName - nom de l'onglet cible
 * @param {HTMLElement} clickedBtn
 */
function switchTab(tabName, clickedBtn) {
  // Masquer tous les contenus
  document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

  // Afficher l'onglet cible
  const target = document.getElementById('tab-' + tabName);
  if (target) target.classList.add('active');
  if (clickedBtn) clickedBtn.classList.add('active');
}

// ============================================================
//  LISTES DYNAMIQUES
// ============================================================

/**
 * Affiche la liste des entrées d'une section
 * @param {string} section
 */
function renderList(section) {
  const container = document.getElementById('list-' + section);
  if (!container) return;
  container.innerHTML = '';

  cvData[section].forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'entry-card';

    let content = '';
    if (section === 'formations') {
      content = `<strong>${item.diplome}</strong>
                 ${item.ecole ? item.ecole : ''}
                 <span>${item.annee || ''}</span>`;
    } else if (section === 'experiences') {
      content = `<strong>${item.poste}</strong>
                 ${item.entreprise ? '@ ' + item.entreprise : ''}
                 <span>${item.periode || ''}</span>`;
    } else {
      content = `<span style="color:#333;font-size:0.82rem">${item.nom}</span>`;
    }

    card.innerHTML = `
      ${content}
      <button class="btn-del" data-section="${section}" data-index="${index}">✕</button>
    `;
    container.appendChild(card);
  });
}

/**
 * Met à jour toutes les listes
 */
function renderAllLists() {
  ['formations', 'experiences', 'competences', 'interets'].forEach(renderList);
}

// ============================================================
//  RENDU DU CV
// ============================================================

/**
 * Sélectionne et lance le bon modèle
 */
function renderCV() {
  const modele = document.getElementById('modele').value;
  const preview = document.getElementById('cv-preview');
  preview.innerHTML = '';
  preview.className = '';

  if (modele === 'classique') {
    renderClassique(preview);
  } else {
    renderModerne(preview);
  }
}

/**
 * Modèle 1 : Classique
 */
function renderClassique(container) {
  container.className = 'cv-classique';

  // En-tête
  let html = `
    <div class="cv-header">
      <h1>${cvData.nom || 'Votre Nom'}</h1>
      ${cvData.poste ? `<div class="cv-poste">${cvData.poste}</div>` : ''}
      <div class="cv-contact">
        ${cvData.email ? '📧 ' + cvData.email : ''}
        ${cvData.tel   ? ' &nbsp;|&nbsp; 📱 ' + cvData.tel   : ''}
        ${cvData.adresse ? ' &nbsp;|&nbsp; 📍 ' + cvData.adresse : ''}
      </div>
    </div>
  `;

  // Profil
  if (cvData.resume) {
    html += `
      <div class="cv-section">
        <h2>Profil</h2>
        <p style="font-size:0.83rem;line-height:1.6">${cvData.resume}</p>
      </div>`;
  }

  // Formations
  if (cvData.formations.length > 0) {
    html += `<div class="cv-section"><h2>Formations</h2>`;
    cvData.formations.forEach(f => {
      html += `
        <div class="cv-item">
          <strong>${f.diplome}</strong>
          ${f.ecole ? f.ecole : ''}
          <span class="meta">${f.annee ? ' — ' + f.annee : ''}</span>
        </div>`;
    });
    html += `</div>`;
  }

  // Expériences
  if (cvData.experiences.length > 0) {
    html += `<div class="cv-section"><h2>Expériences Professionnelles</h2>`;
    cvData.experiences.forEach(e => {
      html += `
        <div class="cv-item">
          <strong>${e.poste}</strong>
          ${e.entreprise ? e.entreprise : ''}
          <span class="meta">${e.periode ? ' — ' + e.periode : ''}</span>
          ${e.desc ? `<br>${e.desc}` : ''}
        </div>`;
    });
    html += `</div>`;
  }

  // Compétences
  if (cvData.competences.length > 0) {
    html += `<div class="cv-section"><h2>Compétences</h2><div class="tags">`;
    cvData.competences.forEach(c => {
      html += `<span class="tag">${c.nom}</span>`;
    });
    html += `</div></div>`;
  }

  // Intérêts
  if (cvData.interets.length > 0) {
    html += `<div class="cv-section"><h2>Centres d'Intérêt</h2><div class="tags">`;
    cvData.interets.forEach(i => {
      html += `<span class="tag orange">${i.nom}</span>`;
    });
    html += `</div></div>`;
  }

  container.innerHTML = html;
}

/**
 * Modèle 2 : Moderne avec sidebar
 */
function renderModerne(container) {
  // Sidebar
  let sidebar = `
    <div class="sidebar">
      <h1>${cvData.nom || 'Votre Nom'}</h1>
      ${cvData.poste ? `<div class="cv-poste">${cvData.poste}</div>` : ''}

      <h3>Contact</h3>
      ${cvData.email   ? `<p>📧 ${cvData.email}</p>`   : ''}
      ${cvData.tel     ? `<p>📱 ${cvData.tel}</p>`     : ''}
      ${cvData.adresse ? `<p>📍 ${cvData.adresse}</p>` : ''}
  `;

  if (cvData.competences.length > 0) {
    sidebar += `<h3>Compétences</h3>`;
    cvData.competences.forEach(c => {
      sidebar += `<span class="badge">${c.nom}</span>`;
    });
  }

  if (cvData.interets.length > 0) {
    sidebar += `<h3>Centres d'Intérêt</h3><ul>`;
    cvData.interets.forEach(i => {
      sidebar += `<li>• ${i.nom}</li>`;
    });
    sidebar += `</ul>`;
  }

  sidebar += `</div>`;

  // Contenu principal
  let main = `<div class="main">`;

  if (cvData.resume) {
    main += `
      <div class="cv-section">
        <h2>Profil</h2>
        <p style="font-size:0.82rem;line-height:1.6">${cvData.resume}</p>
      </div>`;
  }

  if (cvData.formations.length > 0) {
    main += `<div class="cv-section"><h2>Formations</h2>`;
    cvData.formations.forEach(f => {
      main += `
        <div class="cv-item">
          <strong>${f.diplome}</strong>
          ${f.ecole ? ' — ' + f.ecole : ''}
          <span class="meta">${f.annee ? ' (' + f.annee + ')' : ''}</span>
        </div>`;
    });
    main += `</div>`;
  }

  if (cvData.experiences.length > 0) {
    main += `<div class="cv-section"><h2>Expériences</h2>`;
    cvData.experiences.forEach(e => {
      main += `
        <div class="cv-item">
          <strong>${e.poste}</strong>
          ${e.entreprise ? ' @ ' + e.entreprise : ''}
          <span class="meta">${e.periode ? ' (' + e.periode + ')' : ''}</span>
          ${e.desc ? '<br>' + e.desc : ''}
        </div>`;
    });
    main += `</div>`;
  }

  main += `</div>`;

  container.innerHTML = `<div class="cv-moderne-wrapper">${sidebar}${main}</div>`;
}

// ============================================================
//  EXPORT PDF (jsPDF + html2canvas)
// ============================================================

/**
 * Exporte le CV en PDF via html2canvas + jsPDF
 */
async function exportPDF() {
  if (!validateBeforeExport()) return;

  const btn = document.getElementById('btn-export');
  btn.disabled = true;
  btn.textContent = '⏳ Génération...';

  try {
    const { jsPDF } = window.jspdf;
    const cvEl = document.getElementById('cv-preview');

    const canvas = await html2canvas(cvEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pageWidth  = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth  = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Si le CV dépasse une page, on le répartit
    let y = 0;
    let heightLeft = imgHeight;

    pdf.addImage(imgData, 'PNG', 0, y, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      y -= pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, y, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    const nomFichier = (cvData.nom || 'cv').replace(/\s+/g, '_').toLowerCase();
    pdf.save(`${nomFichier}_cv.pdf`);

  } catch (err) {
    console.error('Erreur export PDF :', err);
    alert('Erreur lors de la génération du PDF. Vérifiez votre connexion internet.');
  } finally {
    btn.disabled = false;
    btn.textContent = '📥 Exporter PDF';
  }
}
