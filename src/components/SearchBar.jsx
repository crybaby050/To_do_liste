function SearchBar({search, onChange}){
    return <div>
        <input 
        type="search"
        onChange={(e)=>onChange(e.target.value)}
        value={search}
        />
    </div>
}


export default SearchBar