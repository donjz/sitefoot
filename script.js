const produits = {
    maillots: [
        { id: 1, nom: "AC Milan 2006 Maldini", prix: 199, img: "images/maldini.png", desc: "Le maillot du capitaine légendaire" },
        { id: 2, nom: "Brésil 2002", prix: 179, img: "images/brasil1.webp", desc: "Le maillot le plus beau de l'histoire" },
        { id: 3, nom: "Argentine 1986 Maradona", prix: 189, img: "images/maradona.jpg", desc: "Main de Dieu" },
        { id: 4, nom: "France 1998 Zidane", prix: 159, img: "images/zidane 98.webp", desc: "Champion du monde" },
        { id: 5, nom: "Barcelone 2005 Ronaldinho", prix: 209, img: "images/ronaldinho.jpg", desc: "L'époque magique" },
        { id: 6, nom: "Man United 1999", prix: 169, img: "images/manu.jpg", desc: "Le triplé" },
        { id: 7, nom: "Real Madrid 2002", prix: 195, img: "images/retromadrid.webp", desc: "Les Galactiques" },
        { id: 8, nom: "Juventus 1996", prix: 175, img: "images/juventus96.jpg", desc: "L'ère Del Piero" },
        { id: 9, nom: "Inter 2010", prix: 149, img: "images/inter.jpeg", desc: "Le triplé de Mourinho" },
        { id: 10, nom: "Bayern 2013", prix: 165, img: "images/bayern.jpg", desc: "Le triplé allemand" }
    ],

    posters: [
        { id: 11, nom: "100% Jesus", prix: 45, img: "images/100.jpg", desc: "Le Prime du Prince Ney" },
        { id: 12, nom: "ETERNEL", prix: 49, img: "images/espagne.png", desc: "L'Espagne grave son nom dans l'histoire avec ce triplé historique" },
        { id: 13, nom: "Zidane 1998", prix: 39, img: "images/zizou.jpg", desc: "La tête" },
        { id: 14, nom: "Joga Bonito", prix: 35, img: "images/r10.png", desc: "Danser avec la défense madrilène et etre ovationner" },
        { id: 15, nom: "Il Phénomeno", prix: 52, img: "images/ronaldor9.jpg", desc: "Le Phénomène" },
        { id: 16, nom: "Histoire vs Présent", prix: 42, img: "images/l.jpg", desc: "La bataille de Lusail entre la France et L'Argentine" },
        { id: 17, nom: "Game Over", prix: 48, img: "images/siuuu.jpg", desc: "Le match était terminé avant qu'il ne commence" },
        { id: 18, nom: "La Remontada", prix: 40, img: "images/rr.jpg", desc: "Le plus grand exploit de l'histoire de la LDC" },
        { id: 19, nom: "Infernal Messi", prix: 38, img: "images/messi.jpg", desc: "Le début d'une légende" },
        { id: 20, nom: "Nianthio", prix: 47, img: "images/mané.jpg", desc: "Le Héros National" }
    ],

    crampons: [
        { id: 21, nom: "Predator 1998 ZZ", prix: 249, img: "images/predator.png", desc: "Les fameuses à lames" },
        { id: 22, nom: "Tiempo Ronaldinho Gold", prix: 229, img: "images/TIEMPO.jpg", desc: "La chaussure dorée" },
        { id: 23, nom: "Copa Mundial", prix: 189, img: "images/adidascopa.jpg", desc: "La plus vendue ever" },
        { id: 24, nom: "Puma King Cruyff", prix: 219, img: "images/pumaking.jpg", desc: "Modèle historique" },
        { id: 25, nom: "Adidas PogBoom", prix: 239, img: "images/pogboom.jpg", desc: "Le Prime de la Pioche" },
        { id: 26, nom: "F50 Messi", prix: 199, img: "images/f50.png", desc: "Débuts de Messi" },
        { id: 27, nom: "Hypervenom Neymar", prix: 209, img: "images/hypervenom.png", desc: "Le prime titanesque du Prince Brésilien" },
        { id: 28, nom: "Vapor 1 R9", prix: 259, img: "images/Vapor1.png", desc: "La consécration" },
        { id: 29, nom: "Tiempo Legend VII Sergio Ramos", prix: 179, img: "images/sr4.png", desc: "Classique" },
        { id: 30, nom: "Nike Phantom", prix: 215, img: "images/phantom.png", desc: "Version rétro" }
    ]
}

let panier = []

function creerCarte(produit, categorie) {
    const carte = document.createElement('div')
    carte.className = "product-card p-4 cursor-pointer"
    
    carte.innerHTML = `
        <img src="${produit.img}" class="w-full aspect-square object-cover rounded-xl mb-4" alt="${produit.nom}">
        <h3 class="font-medium">${produit.nom}</h3>
        <p class="text-zinc-400 text-sm mt-1 mb-3">${produit.desc}</p>
        <div class="flex justify-between items-center">
            <span class="text-xl font-bold">${produit.prix} €</span>
            <button onclick="event.stopImmediatePropagation(); ajouterAuPanier(${produit.id}, '${categorie}')" 
                    class="bg-black border border-green-400 px-4 py-2 rounded-xl text-sm hover:bg-green-400 hover:text-black">
                Ajouter
            </button>
        </div>
    `
    
    carte.addEventListener('click', () => {
        alert("Détail : " + produit.nom + "\n\n" + produit.desc + "\nPrix : " + produit.prix + "€")
    })
    
    return carte
}

function chargerProduits() {
    const contMaillots = document.getElementById('maillots-container')
    const contPosters = document.getElementById('posters-container')
    const contCrampons = document.getElementById('crampons-container')

    produits.maillots.forEach(p => contMaillots.appendChild(creerCarte(p, 'maillots')))
    produits.posters.forEach(p => contPosters.appendChild(creerCarte(p, 'posters')))
    produits.crampons.forEach(p => contCrampons.appendChild(creerCarte(p, 'crampons')))
}

function ajouterAuPanier(id, categorie) {
    const liste = produits[categorie]
    const produit = liste.find(p => p.id === id)
    
    if (!produit) return

    const existeDeja = panier.find(item => item.id === produit.id)
    if (existeDeja) {
        existeDeja.quantite = (existeDeja.quantite || 1) + 1
    } else {
        panier.push({...produit, quantite: 1})
    }

    mettreAJourCompteur()
    alert(produit.nom + " ajouté au panier")
}

function mettreAJourCompteur() {
    let total = 0
    panier.forEach(item => total += item.quantite || 1)
    document.getElementById('compteur-panier').textContent = total
}

function ouvrirPanier() {
    document.getElementById('panier-modal').classList.remove('hidden')
    afficherPanier()
}

function fermerPanier() {
    document.getElementById('panier-modal').classList.add('hidden')
}

function afficherPanier() {
    const container = document.getElementById('panier-contenu')
    container.innerHTML = ''
    let totalPrix = 0

    if (panier.length === 0) {
        container.innerHTML = `<p class="text-center text-zinc-400 py-10">Ton panier est vide...</p>`
        document.getElementById('total-prix').textContent = "0 €"
        return
    }

    panier.forEach((item, index) => {
        const prixLigne = item.prix * (item.quantite || 1)
        totalPrix += prixLigne

        const ligne = document.createElement('div')
        ligne.className = "flex justify-between"
        ligne.innerHTML = `
            <div>
                <p>${item.nom}</p>
                <p class="text-sm text-zinc-400">${item.quantite || 1} × ${item.prix}€</p>
            </div>
            <div class="text-right">
                <p class="font-bold">${prixLigne} €</p>
                <button onclick="supprimerArticle(${index})" class="text-red-400 text-xs">supprimer</button>
            </div>
        `
        container.appendChild(ligne)
    })

    document.getElementById('total-prix').textContent = totalPrix + " €"
}

function supprimerArticle(index) {
    panier.splice(index, 1)
    afficherPanier()
    mettreAJourCompteur()
}

function validerCommande() {
    if (panier.length === 0) return
    alert("Merci pour ta commande ! (C'est une simulation pour le projet)")
    panier = []
    mettreAJourCompteur()
    fermerPanier()
}

// Lancement du site
window.onload = () => {
    chargerProduits()
    mettreAJourCompteur()
}