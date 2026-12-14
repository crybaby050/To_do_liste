import ProduitItem from "./ProduitItem"

function ProductList({ produits }) {
    return <div>
        <div>
            {produits.length === 0 ? <p>Aucun produit trouvé</p> :
                <ul>
                    {produits.map(produit => (
                        <ProduitItem produit={produit} key={produit.id}/>
                    ))}
                </ul>
            }
        </div>
        <p>Nombre de produit: {produits.length}</p>
    </div>
}

export default ProductList