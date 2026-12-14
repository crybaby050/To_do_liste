
import ProduitItem from "./ProduitItem"

function ProductList({ produits }) {
    return (
        <section>
            <div className="products-heading">
                <h2>Notre catalogue</h2>
                <span className="products-count">
                    {produits.length} produits
                </span>
            </div>

            {produits.length === 0 ? (
                <p className="empty-message">
                    Aucun produit trouvé. Essayez une autre recherche.
                </p>
            ) : (
                <div className="products-grid">
                    {produits.map(produit => (
                        <ProduitItem
                            produit={produit}
                            key={produit.id}
                        />
                    ))}
                </div>
            )}
        </section>
    )
}

export default ProductList
