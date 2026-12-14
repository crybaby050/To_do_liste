
function ProduitItem({ produit }) {
    return (
        <article className="product-card">

            <div className="product-image">
                {produit.image ? (
                    <img src={produit.image} alt={produit.nom} />
                ) : (
                    <div className="image-placeholder">
                        {produit.nom}
                    </div>
                )}
            </div>

            <div className="product-info">
                <span className="product-category">
                    {produit.categorie}
                </span>

                <h3>{produit.nom}</h3>

                <p className="product-price">
                    {produit.prix.toLocaleString("fr-FR")} FCFA
                </p>
            </div>

        </article>
    )
}

export default ProduitItem
