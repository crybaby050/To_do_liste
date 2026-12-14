import './App.css'
import { useState } from 'react'
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductList';
import CategoryFilter from './components/CategoryFilter';

const produits = [
  { id: 1, nom: "Ordinateur", prix: 200000, categorie: "Informatique", image: null },
  { id: 2, nom: "Casque Bluetooth", prix: 25000, categorie: "Accessoires", image: null },
  { id: 3, nom: "Smartphone Android", prix: 120000, categorie: "Téléphonie", image: null },
  { id: 4, nom: "Imprimante", prix: 65000, categorie: "Informatique", image: null },
  { id: 5, nom: "Souris ergonomique", prix: 8000, categorie: "Accessoires", image: null },
  { id: 6, nom: "iPhone", prix: 450000, categorie: "Téléphonie", image: null },
  { id: 7, nom: "Écran 24 pouces", prix: 85000, categorie: "Informatique", image: null },
  { id: 8, nom: "Tablette", prix: 95000, categorie: "Téléphonie", image: null },
  { id: 9, nom: "Clavier sans fil", prix: 15000, categorie: "Accessoires", image: null },
  { id: 10, nom: "Disque dur externe 1 To", prix: 45000, categorie: "Informatique", image: null }
];

const categories = [
  { id: 1, nom: "Informatique" },
  { id: 2, nom: "Téléphonie" },
  { id: 3, nom: "Accessoires" }
];

function App() {
  const [search, setSearch] = useState("")
  const [categorie, setCategorie] = useState("")

  function reinitialiser() {
    setSearch("")
    setCategorie("")
  }

  function filtre(search, categorie) {
    return produits.filter(produit =>
      produit.nom.toLowerCase().includes(search.toLowerCase()
      )
      &&
      (produit.categorie === categorie || categorie === "")
    )
  }

  const products = filtre(search, categorie)


  return (
    <div className="app">

      <header className="app-header">
        <div className="header-content">
          <h1>Product Explorer</h1>
          <p>Découvrez, recherchez et trouvez le produit qu'il vous faut.</p>
        </div>
      </header>

      <main className="app-main">

        <div className="filters">
          <SearchBar
            search={search}
            onChange={setSearch}
          />

          <CategoryFilter
            categories={categories}
            categorie={categorie}
            onChange={setCategorie}
          />

          <button
            className="reset-button"
            onClick={reinitialiser}
          >
            Réinitialiser
          </button>
        </div>

        <ProductList produits={products} />

      </main>

    </div>
  )

}

export default App
