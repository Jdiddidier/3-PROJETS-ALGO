const prompt = require("prompt-sync")();

let joueur = {
    nom: "guerrier de feu",
    pv: 100,
};
let adversaire = {
    nom: "sombre lutain",
    pv: 100,
};
const attaques = [
    { nom: "frappe rapide", puissance: 10, precision: 0.5, type: "attaque" },
    { nom: "soin léger", puissance: 15, precision: 0.25, type: "soins" },
    { nom: "coup puissant", puissance: 20, precision: 0.25, type: "attaque" },
    { nom: "frappe dévastatrice", puissance: 30, precision: 0.33, type: "attaque" },
];
const attaqueAdversaire = [
    { nom: "griffe sombre", puissance: 10, precision: 0.5, type: "attaque" },
    { nom: "Régénération sombre", puissance: 15, precision: 0.25, type: "soins" },
    { nom: "Coup sombre", puissance: 20, precision: 0.25, type: "attaque" },
    { nom: "Frappe des ténébres", puissance: 30, precision: 0.33, type: "attaque" },
];
//   fonction d'attaque aléatoire de l'adversaire
function choixAdversaire() {
    const index = Math.floor(Math.random() * attaqueAdversaire.length);
    return attaqueAdversaire[index];
}
//   fonction pour executer une attaque
function executerAttaque(attaquant, cible, attaque) {
    const touche = (Math.random() <= attaque.precision);
    if (touche) {
        if (attaque.type === "attaque") {
            cible.pv -= attaque.puissance;
            console.log("");

            console.log(`${attaquant.nom} utilise ${attaque.nom} et inflige ${attaque.puissance} PV à ${cible.nom} `);
        } else if (attaque.type === "soins") {
            attaquant.pv += attaque.puissance;
            console.log(` ${attaquant.nom} utilise ${attaque.nom} et récupère ${attaque.puissance}`);
        } else {
            console.log(`${attaquant.nom} utilise ${attaque.nom} mais échoue! `);
        }
        if (cible.pv < 0) cible.pv = 0
    }
}
function afficherPV() {
    console.log(` ${joueur.nom}: ${joueur.pv} PV`),
        console.log(` ${adversaire.nom}: ${adversaire.pv} PV `);

}
function combat() {
    console.log("Début du combat");
    while (joueur.pv > 0 && adversaire.pv > 0) {
        afficherPV()
        console.log(" Choisissez votre attaque ")
        for (let i = 0; i < attaques.length; i++) {
            const atk = attaques[i]
            if (atk.type === "attaque") {
                console.log(`${i + 1}) ${atk.nom}(${atk.puissance}  pv )`)
            } else {
                console.log(`${i + 1}) ${atk.nom}(soin ${atk.puissance}  pv )`)
            }
        }
        let choice = prompt("Entrez votre choix 1-4 :")
        while (!["1", "2", "3", "4"].includes(choice)) {
            choice = prompt("Entré invalide! Choisissez entre 1 et 4")
        }
        const attaqueChoice = attaques[parseInt(choice) - 1];
        executerAttaque(joueur, adversaire, attaqueChoice);

        if (adversaire.pv <= 0) {
            console.log(`${adversaire.nom}est vaincu!`);
            break;
        }
        console.log("  Tour de l'adversaire!");
        const attaqueAdv = choixAdversaire();
        executerAttaque(adversaire, joueur, attaqueAdv);
        if (joueur.pv <= 0) {
            console.log(`${joueur.nom} est vaincue`);
        }
    }
    console.log("Fin du combat");
}
combat()