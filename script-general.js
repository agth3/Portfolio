
/*   SCRIPT DE GESTION DE LANGUE   */

async function loadLang(lang) {
  try {
    const res = await fetch(`text-${lang}.json`);
    if (!res.ok) throw new Error(`Fichier introuvable : text-${lang}.json`);

    const dict = await res.json();

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = dict[key];
      if (!translation) return;

      if (translation.includes('<')) {
        el.innerHTML = translation;
      } else {
        el.textContent = translation;
      }
    });

updateCursorText(dict);
    
    localStorage.setItem("lang", lang);
  } catch (error) {
    console.error("Erreur lors du chargement de la langue :", error.message);
  }
}


function updateCursorText(dict) {
  const cursorText = dict.cursorText || "voir plus";
  
  const cursorSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="24" viewBox="0 0 64 24"><text x="0" y="18" font-family="sans-serif" font-size="15" fill="black">${cursorText}</text></svg>`;
  const encodedSVG = encodeURIComponent(cursorSVG).replace(/'/g, '%27');
  
  document.querySelectorAll('.section-clic').forEach(element => {
    element.style.cursor = `url('data:image/svg+xml;utf8,${encodedSVG}') 8 18, auto`;
  });
}

  document.addEventListener("DOMContentLoaded", function () {
    // Charger la langue sauvegardée ou "fr" par défaut
    const savedLang = localStorage.getItem("lang") || "fr";
    loadLang(savedLang);

    // Bascule langue au clic sur le bouton
    document.getElementById("lang-menu").addEventListener("click", function (e) {
      e.preventDefault(); // évite le scroll en haut à cause du href="#"
      const currentLang = localStorage.getItem("lang") || "fr";
      const newLang = currentLang === "fr" ? "en" : "fr";
      loadLang(newLang);
    });
  });


/* SCRIPT GESTION DES STYLE HOVER DU MENU */

document.addEventListener("DOMContentLoaded", function () {
  const hoverables = document.querySelectorAll('.hoverable');
  const nomMenuDiv = document.getElementById('nom-menu');

  function applyHoverClasses(target) {
    hoverables.forEach(el => el.classList.remove('hovered-focus', 'hovered'));
    target.classList.add('hovered-focus');

    // Si l'élément ciblé est dans nom-menu, appliquer aussi à la div parent
    if (nomMenuDiv && target.closest('#nom-menu')) {
      nomMenuDiv.classList.add('hovered-focus');
    }

    hoverables.forEach(el => {
      if (el !== target) {
        // Ne pas appliquer "hovered" aux éléments de nom-menu si on cible nom-menu
        const skipNomMenu = target.closest('#nom-menu') && el.closest('#nom-menu');
        if (!skipNomMenu) {
          el.classList.add('hovered');
        }
      }
    });
  }

  function resetHoverClasses() {
    hoverables.forEach(el => el.classList.remove('hovered-focus', 'hovered'));
    if (nomMenuDiv) {
      nomMenuDiv.classList.remove('hovered-focus', 'hovered');
    }
  }

  hoverables.forEach(el => {
    // Desktop : survol
    el.addEventListener('mouseenter', () => applyHoverClasses(el));
    el.addEventListener('mouseleave', resetHoverClasses);

    // Mobile : un seul tap applique les styles (et déclenche le lien normalement)
    el.addEventListener('click', e => {
      e.stopPropagation();
      applyHoverClasses(el);
      setTimeout(resetHoverClasses, 800);
    });
  });

  // Tap/clic en dehors du menu : on remet tout à zéro
  document.addEventListener('click', resetHoverClasses);
});