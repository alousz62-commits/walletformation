 function showImage(index, btnElement) {
            // 1. Gestion des IMAGES : On retire 'active' de partout et on l'ajoute à la cible
            const images = document.querySelectorAll('.viewer-img');
            images.forEach(img => img.classList.remove('active'));
            
            const targetImg = document.getElementById('img' + index);
            if(targetImg) targetImg.classList.add('active');

            // 2. Gestion des BOUTONS : On retire 'active' de tous les boutons
            const buttons = document.querySelectorAll('.controls button');
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // On ajoute 'active' au bouton cliqué
            btnElement.classList.add('active');
        }
   