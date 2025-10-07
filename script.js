const calendrierDuCrayon = {
    septembre: 10,
    octobre: 9,
    novembre: 8,
    decembre: 7,
    janvier: 6,
    fevrier: 5,
    mars: 4,
    avril: 3,
    mai: 2,
    juin: 1,
};

function drawMyPen(month) {
    // Vérifier si le mois existe
    if (!calendrierDuCrayon[month]) {
        return "Mois invalide";
    }

    // Nombre d'étages du crayon
    const etagesCrayon = calendrierDuCrayon[month];

    // Déterminer le nombre d'étages de la gomme
    let etagesGomme = 2; // par défaut
    if (month === "mars" || month === "avril" || month === "mai" || month === "juin") {
        etagesGomme = 1;
    }

    // Commencer avec la mine du crayon
    let crayon = " /\\\n/__\\\n";

    // Ajouter les étages du corps du crayon
    for (let i = 0; i < etagesCrayon; i++) {
        crayon += "||||\n";
    }

    // Ajouter la gomme
    if (etagesGomme === 2) {
        crayon += "|__|\n|  |\n|__|\n";
    } else {
        crayon += "|__|\n|__|\n";
    }

    return crayon;
}

// Exemples simples
console.log(drawMyPen('septembre'));
console.log(drawMyPen('fevrier'));
console.log(drawMyPen('mars'));
console.log(drawMyPen('juin'));
