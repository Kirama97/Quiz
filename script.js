import {data} from "./data.js";

// console.log(data);

const score = document.getElementById("score");
const questionElement = document.getElementById("question");
const reponsesElement = document.getElementById("reponses");
const valider = document.getElementById("valider");
const liste = document.getElementById("ul");
const app = document.getElementById("app");



function afficherQuestion() {
    const questions = data;

    questions.forEach((q, index) => {
        // Création du conteneur de la question
        let box = document.createElement("div");
        box.className = "text-neutral-00 rounded-lg p-5  h-full";
        box.innerHTML = `
            <div class="flex flex-col md:flex-row items-center gap-2 md:gap-5 mb-5">
                <h2 class=" md:text-lg text-xl font-bold">Question ${index + 1}:</h2>
                <p class="max-md:text-center  text-md md:text-xl font-bold my-5">${q.question}</p>
            </div>
            <div class="p-5 text-neutral-100 rounded-lg bg-neutral-800">
                <p class="text-lg font-semibold mb-4">Réponses :</p>
                <ul class="md:ml-5 space-y-3"></ul>
            </div>
        `;
        app.appendChild(box);

        // Sélection du <ul> créé dans cette box
        let ul = box.querySelector("ul");

        // Ajout des réponses
        q.reponses.forEach((rep , rIndex) => {
            //  console.log(rep.correct);
            let li = document.createElement("li");
            li.className = "bg-neutral-400 p-3 w-full flex items-center mb-3 rounded-xl";
            li.innerHTML = `
              <label class="inline-flex items-center  gap-5 cursor-pointer w-full">
                    <input type="radio" name="q-${index}" class="sr-only peer" data-bon="${rep.correct}" data-q="${index}" data-r="${rIndex}">
                    <div class="btn w-11 h-6 bg-gray-300 rounded-full relative transition">
                        <div class="switch absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-all"></div>
                    </div>
                    <span class="  text-md text-gray-100">${rep.texte}</span>
                </label>
            `;
            ul.appendChild(li);

        });

        
        
    });
}
afficherQuestion();


// Ajoute l'animation / couleur du switch à la sélection
const radios = app.querySelectorAll('input[type="radio"]');
radios.forEach(radio => {
    radio.addEventListener('change', () => {
        const groupName = radio.name;
        const group = app.querySelectorAll(`input[name="${groupName}"]`);
       
        group.forEach(inp => {
            const li = inp.closest('li');
            console.log(inp);
            const btn = li.querySelector('.btn');
            const sw = li.querySelector('.switch');

            if (inp.checked) {
                // état sélectionné : déplacer le switch et colorer le fond
                btn.classList.remove('bg-gray-300');
                btn.classList.add('bg-indigo-500'); // couleur pour sélection (modifie si tu veux)
                sw.classList.remove('bg-white');
                sw.classList.add('bg-green-500');
                sw.style.transform = 'translateX(20px)';
            } else {
                // état non sélectionné : remettre à l'état initial
                btn.classList.remove('bg-indigo-500');
                btn.classList.add('bg-gray-300');
                sw.classList.remove('bg-green-500');
                sw.classList.add('bg-white');
                sw.style.transform = 'translateX(0)';
            }
        });
    });
});


 function showPopup(finalScore) {
    const popup = document.getElementById('popup');
    const finalScoreElement = document.getElementById('finalScore');
    finalScoreElement.innerText = finalScore;
    popup.classList.remove('hidden');

    const closePopupBtn = document.getElementById('closePopup');
    closePopupBtn.addEventListener('click', () => {
        popup.classList.add('hidden');
    }); 
}


// valider.addEventListener("click", () => {
//     const questions = data;
//     let bonnes = 0;

//     questions.forEach((q, index) => {
//         const selected = app.querySelector(`input[name="q-${index}"]:checked`);
//         // Marquer toutes les bonnes réponses pour la question
//         const inputsQ = app.querySelectorAll(`input[name="q-${index}"]`);
//         inputsQ.forEach(inp => {
//             const li = inp.closest('li');
//             const sw = li.querySelector('.switch');
//             const btn = li.querySelector('.btn');
//             const isCorrect = inp.dataset.bon === 'true';
//             if (isCorrect) {
//                 li.classList.remove("bg-neutral-400");
//                 li.classList.add("bg-green-600", "text-white");
//                 sw.style.transform = "translateX(20px)";
//                 sw.classList.remove('bg-white');
//                 sw.classList.add('bg-green-500');
//             }
//         });

//         if (selected) {
//             if (selected.dataset.bon === 'true') {
//                 bonnes++;
//             } else {
//                 // Si mauvaise sélection, la marquer en rouge
//                 const liSel = selected.closest('li');
//                 liSel.classList.remove("bg-neutral-400");
//                 liSel.classList.add("bg-red-600", "text-white");
//             }
//         }
//     });

//     // Désactiver les inputs après validation (déplacé ici)
//     const allRadios = app.querySelectorAll('input[type="radio"]');
//     allRadios.forEach(r => r.disabled = true);

//     // Afficher le score (ex: "3 / 5")
//     score.innerText = `${bonnes} / ${questions.length}`;
//     showPopup(bonnes);
// });
// .




valider.addEventListener("click", () => {
    const questions = data;

    // Vérifier que chaque question a une réponse sélectionnée
    const answered = app.querySelectorAll('input[type="radio"]:checked').length;
    if (answered < questions.length) {
        alert(`Veuillez répondre à toutes les questions (${answered} / ${questions.length})`);

        // Faire défiler jusqu'à la première question non répondue
        for (let i = 0; i < questions.length; i++) {
            const firstInput = app.querySelector(`input[name="q-${i}"]`);
            const selected = app.querySelector(`input[name="q-${i}"]:checked`);
            if (firstInput && !selected) {
                // trouver le conteneur de la question et défiler vers lui
                const questionBox = firstInput.closest('div.text-neutral-00') || firstInput.closest('div');
                if (questionBox) questionBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                break;
            }
        }
        return;
    }

    let bonnes = 0;

    questions.forEach((q, index) => {
        const selected = app.querySelector(`input[name="q-${index}"]:checked`);
        // Marquer toutes les bonnes réponses pour la question
        const inputsQ = app.querySelectorAll(`input[name="q-${index}"]`);
        inputsQ.forEach(inp => {
            const li = inp.closest('li');
            const sw = li.querySelector('.switch');
            const btn = li.querySelector('.btn');
            const isCorrect = inp.dataset.bon === 'true';
            if (isCorrect) {
                li.classList.remove("bg-neutral-400");
                li.classList.add("bg-green-600", "text-white");
                btn.classList.remove('bg-indigo-500');
                btn.classList.add('bg-white');
                sw.style.transform = "translateX(20px)";
                sw.classList.remove('bg-white');
                sw.classList.add('bg-green-500');
            }
        });

        if (selected) {
            if (selected.dataset.bon === 'true') {
                bonnes++;
            } else {
                // Si mauvaise sélection, la marquer en rouge
                 const liSel = selected.closest('li');
                  const sw = liSel.querySelector('.switch');
                  const btn = liSel.querySelector('.btn');
                liSel.classList.remove("bg-neutral-400");
                liSel.classList.add("bg-red-600", "text-white");
                btn.classList.remove('bg-indigo-500');
                btn.classList.add('bg-white');
                sw.classList.remove('bg-green-500');
                sw.classList.add('bg-red-600');
            }
        }
    });

    // Désactiver les inputs après validation
    const allRadios = app.querySelectorAll('input[type="radio"]');
    allRadios.forEach(r => r.disabled = true);

    // Afficher le score (ex: "3 / 5")
    score.innerText = `${bonnes} / ${questions.length}`;
     showPopup(bonnes);
      valider.classList.remove("bg-green-600");
      valider.classList.remove("text-black");
      valider.classList.remove("hover:bg-green-600");
      valider.classList.remove("hover:bg-indigo-800");
      valider.classList.add("text-white");
      valider.classList.add("bg-indigo-800");

     valider.textContent = "Refaire";
        valider.addEventListener("click", () => {
           
            location.reload();
            
        });

     
});
















