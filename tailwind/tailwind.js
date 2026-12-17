tailwind.config = {
  theme: {
    extend: {
      colors: {
        nuit: '#000000',        // Noir : fond du header, du footer et des formations récentes, titres, boutons sombres
        vert: '#ffeb53',        // Jaune vif : icônes des avantages, trait sous "Nous contacter", séparateur du footer, début du voile du hero
        turquoise: '#ffb04fae', // Orange clair : fin du voile du hero
        menthe: '#fff756',      // Jaune clair : fond de la section auteurs, bouton Envoyer
        clair: '#9a8b41',       // Kaki : fond des sections avantages et à propos
        etoile: '#ffc1070c'     // Jaune doré : étoiles de notation
      },
      backgroundImage: {
        marque: 'linear-gradient(to right, #ffa444, #fdaf43a4)' // Dégradé orange : bouton Inscription et barre en haut du footer
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'] // Police du site
      }
    }
  }
};