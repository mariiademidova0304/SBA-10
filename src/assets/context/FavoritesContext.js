import { createContext, useMemo, useState } from "react";

export const FavoritesContext = createContext({
    favorites: [],
    addToFavs: () => { },
    removeFromFavs: () => { },
    checkFavs: () => { }
})

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([]);

    const addToFavs = (id) => { 
        setFavorites(prev => 
        [...prev, id]
        )
    }

    const removeFromFavs = (id) => {
        setFavorites(prev => 
            prev.filter( thisId => thisId !== id)
        )
    }

    const checkFavs = (id) => {
        if (favorites.includes(id)) {
            return true;
        } else {
            return false;
        }
    }

    const favoritesValue = useMemo(() => ({favorites, addToFavs, removeFromFavs, checkFavs}, [favorites]));

    return (
        <FavoritesContext.Provider value={favoritesValue}>
            {children}
        </FavoritesContext.Provider>
    )
}