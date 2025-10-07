function drawMyPen(month) {
  let etages = 0;
  let gomme = 2;

  // On choisit le nombre d'étages selon le mois
  if (month === "septembre") etages = 10;
  else if (month === "octobre") etages = 9;
  else if (month === "novembre") etages = 8;
  else if (month === "decembre") etages = 7;
  else if (month === "janvier") etages = 6;
  else if (month === "fevrier") etages = 5;
  else if (month === "mars") etages = 4;
  else if (month === "avril") etages = 3;
  else if (month === "mai") etages = 2;
  else if (month === "juin") etages = 1;
  else return "Mois invalide";

  // À partir de mars, la gomme a un seul étage
  if (month === "mars" || month === "avril" || month === "mai" || month === "juin") {
    gomme = 1;
  }

  // On commence à construire le crayon
  let crayon = " /\\\n/__\\\n";

  // On ajoute les étages du corps
  let i = 0;
  while (i < etages) {
    crayon += "||||\n";
    i++;
  }

  // On ajoute la gomme
  if (gomme === 2) {
    crayon += "|__|\n|  |\n|__|\n";
  } else {
    crayon += "|__|\n|__|\n";
  }

  return crayon;
}

// Exemples
console.log(drawMyPen("septembre"));
console.log(drawMyPen("fevrier"));
console.log(drawMyPen("mars"));
console.log(drawMyPen("juin"));
