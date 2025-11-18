/* Componente campo de búsqueda */

import TitleSF from "./TitleSF";

const SearchField = () => 
{
    return(
        <>
            <TitleSF/>
            <input className={"searchFieldBox"}></input>
            <button className={"buttonSearchField"}> Buscar</button>
        </>
    )
    
}

export default SearchField;