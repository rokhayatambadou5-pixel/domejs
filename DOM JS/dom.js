
        // 1. Sélection des éléments HTML
        const counterEl = document.getElementById('counter');
        const badgeMax = document.getElementById('badge-max');
        const badgeMin = document.getElementById('badge-min');
        const btnInc = document.getElementById('btn-inc');
        const btnDec = document.getElementById('btn-dec');
        const btnReset = document.getElementById('btn-reset');

        // 2. État initial
        let compteur = 0;
        let voices = [];

        // 3. Gestion de la Voix (Chargement)
        if ('speechSynthesis' in window) {
            window.speechSynthesis.onvoiceschanged = () => {
                voices = window.speechSynthesis.getVoices();
            };
        }

        // Fonction pour parler
        function parler() {
            const phrase = `Client numéro ${compteur} au guichet`;
            const vocal = new SpeechSynthesisUtterance(phrase);
            
            // Chercher une voix FR
            const maVoix = voices.find(v => v.name.includes('Google') && v.lang.includes('fr')) 
                        || voices.find(v => v.lang.includes('fr'));
            
            if (maVoix) vocal.voice = maVoix;
            vocal.rate = 1;

            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(vocal);
        }

        // 4. Fonction principale de mise à jour de l'interface (UI)
        function updateUI() {
            // Mise à jour du texte
            counterEl.textContent = compteur;

            // Gestion des Couleurs (Classes CSS)
            counterEl.classList.remove('blue', 'gold', 'red'); // On nettoie
            
            if (compteur === 10) {
                counterEl.classList.add('gold');
                badgeMax.classList.add('show');
            } else if (compteur === 0) {
                counterEl.classList.add('red');
                badgeMin.classList.add('show');
            } else {
                counterEl.classList.add('blue');
                // Cacher les badges
                badgeMax.classList.remove('show');
                badgeMin.classList.remove('show');
            }

            // Gestion du bouton Reset (Visible si > 0)
            if (compteur > 0) {
                btnReset.classList.add('visible');
            } else {
                btnReset.classList.remove('visible');
            }

            // Gestion du bouton "+" (Désactivé si >= 10)
            btnInc.disabled = (compteur >= 10);
        }

        // 5. Écouteurs d'événements (Clicks)

        // Bouton +
        btnInc.addEventListener('click', () => {
            if (compteur < 10) {
                compteur++;
                updateUI();
                parler();
            }
        });

        // Bouton -
        btnDec.addEventListener('click', () => {
            if (compteur > 0) {
                compteur--;
                updateUI();
            }
        });

        // Bouton Reset
        btnReset.addEventListener('click', () => {
            compteur = 0;
            updateUI();
        });

        // Initialisation au démarrage
        updateUI();


        elmnbtn.addEventListener("click" , function() {
         if (elmnom.value=="" || elmprenom.value==""|| elmage.value=="" ) {
            alert("veillez remplir tous les champs");
            return;
         }
         alert("test1")
            
        })


        function affichercard() {
            elmentP.innerHTML="";
            tabpersonne.forEach(p=> {
           elmentP.insertAdjacentHTML("afterbegin",)
            })
            
        }
 