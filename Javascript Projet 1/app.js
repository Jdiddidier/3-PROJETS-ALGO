const prompt = require("prompt-sync")();

let choixFait = [];

console.log("Vous êtes dans une maison abandonnée, dans une chambre sombre, humide et poisseuse.");
console.log("Vous ne vous souvenez pas comment vous avez fait pour vous retrouver ici.");
console.log("Il y a bien des histoires dans la région qui parlent d'enlèvements de développeurs web...");
console.log("Mais jusqu’à présent, vous pensiez que tout cela n’était que des légendes urbaines.");
console.log("\nQue faites-vous ?");
console.log("1) Explorer la chambre");
console.log("2) Sortir de la chambre");

let reponse1 = prompt("");
if (reponse1 === "1") {
    choixFait.push("Explorer la chambre");

    console.log("\nVous regardez autour de vous... tout est délabré.");
    console.log("Vous êtes attiré par une petite console à côté d’un lit — si on peut encore appeler ça un lit vu l’état du matelas.");
    console.log("Cette console possède un tiroir. Que faites-vous ?");
    console.log("1) Vous vous dirigez vers la console");
    console.log("2) Sortir de la chambre");

    let reponse2 = prompt("");

    if (reponse2 === "1") {
        choixFait.push("Aller vers la console");

        console.log("\nVous ouvrez le tiroir...");
        console.log("À l’intérieur, vous trouvez une vieille lampe de poche qui éclaire par intermittence, une clé rouillée et un bout de papier froissé.");
        console.log("Sur celui-ci, vous devinez... 'ri7...'");
        console.log("\nQue faites-vous ?");
        console.log("1) Retourner dans le couloir");
        console.log("2) Examiner le papier de plus près");

        let reponse3 = prompt("");

        if (reponse3 === "1") {
            choixFait.push("Retourner dans le couloir");
            console.log("Vous retournez dans le couloir avec la lampe à la main.");
            console.log("La lumière vacille... une ombre bouge au fond du couloir.");
            console.log("Fin du chapitre 1 (à suivre...)");
        } else if (reponse3 === "2") {
            choixFait.push("Examiner le papier");
            console.log("\nVous approchez le papier de la lampe...");
            console.log("Les lettres s’effacent lentement et la lampe s’éteint brusquement.");
            console.log("Un souffle glacial effleure votre nuque...");
            console.log("Fin du chapitre 1 (à suivre...)");
        } else {
            console.log("Erreur : veuillez taper 1 ou 2.");
        }

    } else if (reponse2 === "2") {
        choixFait.push("Sortir de la chambre");

        console.log("Vous décidez de sortir de la chambre.");
        console.log("Vous reconnaissez difficilement un long corridor, mais vous n’y voyez rien.");
        console.log("Vous glissez la main dans votre poche pour utiliser la lampe de votre portable...");
        console.log("C’est à ce moment-là que vous réalisez que vous n’avez plus rien sur vous. Vous avez été dépouillé !");
        console.log("Que faites-vous ?");
        console.log("1) Vous avancez quand même");
        console.log("2) Vous retournez explorer la chambre");

        let reponse3 = prompt("> ");

        if (reponse3 === "1") {
            choixFait.push("Avancer dans le couloir");
            console.log("Vous avancez prudemment dans le noir...");
            console.log("Un grincement résonne. Quelque chose bouge derrière vous.");
            console.log("Fin du chapitre 1 (à suivre...)");
        } else if (reponse3 === "2") {
            choixFait.push("Retourner dans la chambre");
            console.log("Vous retournez précipitamment dans la chambre, le cœur battant.");
            console.log("La porte se referme violemment derrière vous...");
            console.log("Fin du chapitre 1 (à suivre...)");
        } else {
            console.log("Erreur : veuillez taper 1 ou 2.");
        }
    } else {
        console.log("Erreur : veuillez taper 1 ou 2.");
    }
} else if (reponse1 === "2") {
    choixFait.push("Sortir directement de la chambre");
    console.log("Vous ouvrez la porte... un souffle glacé vous frôle.");
    console.log("Un long couloir s’étend devant vous, plongé dans le noir complet.");
    console.log("Fin du chapitre 1 (à suivre...)");
} else {
    console.log("Erreur : veuillez taper 1 ou 2.");
}
console.log("Vos choix :", choixFait.join(""));