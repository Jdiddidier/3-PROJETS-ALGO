const prompt = require("prompt-sync")();
let score = 0;

const questions = [
    {
        question: "Quel personnage mystérieux sème la terreur dans le village de Sleepy Hollow dans le film de Tim Burton de 1999 ?",
        options: ["1) Une sorcière sans tête", "2) Un cavalier sans tête", "3) Un fantôme sans tête", "4) Un chasseur sans tête"],
        correct: 2
    },
    {
        question: "Qui est l’acteur principal du film d’horreur Constantine sorti en 2005 ?",
        options: ["1) Adrien Brody", "2) Johnny Depp", "3) Keanu Reeves", "4) Jim Carrey"],
        correct: 3
    },
    {
        question: "Quelle saga de films d'horreur a fait son retour en 2023 avec un dixième film ?",
        options: ["1) Halloween", "2) Saw", "3) Scream", "4) Paranormal Activity"],
        correct: 2
    },
    {
        question: "Lequel de ces films d’horreur met en scène ce clown tueur ?",
        options: ["1) Terrifier", "2) Creep", "3) Candyman", "4) Midsommar"],
        correct: 1
    },
    {
        question: "Quelle célèbre actrice est la première victime de Ghostface dans la saga Scream ?",
        options: ["1) Courtney Cox", "2) Jennifer Love Hewitt", "3) Drew Barrymore", "4) Sarah Michelle Gellar"],
        correct: 3
    }
]
function startQuizz() {
    score = 0;
    console.log("2 Bienvenue dans le quiz du projet 2 !")
    for (let index = 0; index < questions.length; index++) {
        const q = questions[index];
        console.log(`\nQuestion ${index + 1}: ${q.question}`)
        for (let j = 0; j < q.options.length; j++) {
            console.log(q.options[j])
        }
        let reponse = prompt("Votre réponse (1-4) : ")

        while (!["1", "2", "3", "4"].includes(reponse)) {
            console.log("Entrée invalide. Tapez 1, 2, 3 ou 4.")
            reponse = prompt("Votre réponse (1-4) : ")
        }
        if (parseInt(reponse) === q.correct) {
            score++
            console.log(" Bonne réponse !")
        } else {
            console.log(`Mauvaise réponse, la bonne était : ${q.correct}`)
        }
    }
    console.log(" Fin du quiz !");
    console.log(`Votre score final est : ${score} / ${questions.length}`)
    if (score >= 4) console.log(" T'y es un tigre Frere !")
    else if (score >= 2) console.log(" Mouais,viens on va boire une biere !")
    else console.log(" Va te jeter aux Goudes !")

    const replay = prompt("Voulez-vous rejouer ? (o/n) : ")
    if (replay.toLowerCase() === "o") startQuizz()
    else console.log("Merci d’avoir joué !")
}
startQuizz()
