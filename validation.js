/**
 * validation.js — Validation des champs du formulaire
 * Générateur de CV IAM BIG2 — M. MBOUP
 */

/**
 * Valide un email
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Valide un numéro de téléphone sénégalais
 * Formats acceptés : 70, 75, 76, 77, 78
 * Ex : 77 123 45 67 ou 771234567
 * @param {string} tel
 * @returns {boolean}
 */
function isValidTelSenegal(tel) {
  const cleaned = tel.replace(/\s/g, '');
  const regex = /^(7[05678])\d{7}$/;
  return regex.test(cleaned);
}

/**
 * Valide le mot de passe (min 6 caractères)
 * @param {string} mdp
 * @returns {boolean}
 */
function isValidPassword(mdp) {
  return mdp.length === 0 || mdp.length >= 6;
}

/**
 * Affiche ou masque un message d'erreur
 * @param {string} id - ID de l'élément d'erreur
 * @param {boolean} show
 */
function toggleError(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  if (show) {
    el.classList.add('show');
  } else {
    el.classList.remove('show');
  }
}

/**
 * Ajoute/retire la classe "invalid" sur un input
 * @param {string} inputId
 * @param {boolean} invalid
 */
function toggleInvalid(inputId, invalid) {
  const el = document.getElementById(inputId);
  if (!el) return;
  if (invalid) {
    el.classList.add('invalid');
  } else {
    el.classList.remove('invalid');
  }
}

/**
 * Valide tous les champs en temps réel et affiche les erreurs
 * @returns {boolean} true si tout est valide
 */
function validateAll() {
  let isValid = true;

  // Nom obligatoire
  const nom = document.getElementById('nom').value.trim();
  const nomInvalid = nom === '';
  toggleError('err-nom', nomInvalid);
  toggleInvalid('nom', nomInvalid);
  if (nomInvalid) isValid = false;

  // Email : valider seulement si rempli
  const email = document.getElementById('email').value.trim();
  const emailInvalid = email !== '' && !isValidEmail(email);
  toggleError('err-email', emailInvalid);
  toggleInvalid('email', emailInvalid);
  if (emailInvalid) isValid = false;

  // Téléphone : valider seulement si rempli
  const tel = document.getElementById('tel').value.trim();
  const telInvalid = tel !== '' && !isValidTelSenegal(tel);
  toggleError('err-tel', telInvalid);
  toggleInvalid('tel', telInvalid);
  if (telInvalid) isValid = false;

  // Mot de passe : valider seulement si rempli
  const mdp = document.getElementById('motdepasse').value;
  const mdpInvalid = !isValidPassword(mdp);
  toggleError('err-mdp', mdpInvalid);
  toggleInvalid('motdepasse', mdpInvalid);
  if (mdpInvalid) isValid = false;

  return isValid;
}

/**
 * Valide avant l'export PDF
 * Vérifie les champs obligatoires avec alertes
 * @returns {boolean}
 */
function validateBeforeExport() {
  const nom = document.getElementById('nom').value.trim();
  if (!nom) {
    alert('⚠️ Le nom est obligatoire avant d\'exporter.');
    document.getElementById('nom').focus();
    return false;
  }

  const email = document.getElementById('email').value.trim();
  if (email && !isValidEmail(email)) {
    alert('⚠️ L\'adresse email est invalide.');
    document.getElementById('email').focus();
    return false;
  }

  const tel = document.getElementById('tel').value.trim();
  if (tel && !isValidTelSenegal(tel)) {
    alert('⚠️ Le numéro de téléphone est invalide (format attendu : 7X XXX XX XX).');
    document.getElementById('tel').focus();
    return false;
  }

  const mdp = document.getElementById('motdepasse').value;
  if (!isValidPassword(mdp)) {
    alert('⚠️ Le mot de passe doit contenir au moins 6 caractères.');
    document.getElementById('motdepasse').focus();
    return false;
  }

  return true;
}
