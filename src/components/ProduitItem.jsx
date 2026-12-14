function ProduitItem({produit}){
    return <li>
        <p>Nom: <span>{produit.nom}</span></p>
        <p>Prix: <span>{produit.prix}</span></p>
        <p>Categorie: <span>{produit.categorie}</span></p>
    </li>
}


export default ProduitItem