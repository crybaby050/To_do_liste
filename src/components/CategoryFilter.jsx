function CategoryFilter({categories, categorie, onChange}){
    return <div>
        <select 
        value={categorie}
        onChange={(e)=>onChange(e.target.value)}
        >
            <option value="">Toutes les categories</option>
            {categories.map(cate => (
                <option value={cate.nom} key={cate.id}>
                    {cate.nom}
                </option>
            ))}
        </select>
    </div>
}

export default CategoryFilter