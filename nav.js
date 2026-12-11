// Liste des onglets du portfolio.
// Pour ajouter une leçon : copier lecon-1.html en lecon-2.html,
// puis ajouter UNE ligne ci-dessous. Tous les menus se mettent à jour.
const PAGES = [
  { titre: "Accueil",  fichier: "index.html" },
  { titre: "Leçon 1",  fichier: "lecon-1.html" },
  // { titre: "Leçon 2", fichier: "lecon-2.html" },
  { titre: "Bilan final", fichier: "bilan.html" }
];

(function () {
  const nav = document.getElementById("menu");
  if (!nav) return;
  const courant = location.pathname.split("/").pop() || "index.html";
  PAGES.forEach(function (p) {
    const a = document.createElement("a");
    a.href = p.fichier;
    a.textContent = p.titre;
    if (p.fichier === courant) a.className = "actif";
    nav.appendChild(a);
  });
})();
