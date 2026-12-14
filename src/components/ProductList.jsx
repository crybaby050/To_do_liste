function ProductList({ produits }) {
    return <div>
        <div>
            {produits.length === 0 ? <p>Aucun produit trouvé</p> :
                <ul>
                    {produits.map(produit => (
                        <li key={produit.id}>
                            Nom: {produit.nom}
                            Prix: {produit.prix}
                            Categorie: {produit.categorie}
                        </li>
                    ))}
                </ul>
            }
        </div>
        <p>Nombre de produit: {produits.length}</p>
    </div>
}

export default ProductList