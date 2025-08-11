import { useContext, useState } from "react";
import { FavoritesContext } from "../../context/FavoritesContext";
import CategoryRecipesList from "../recipes/CategoryRecipesList";

export default function FavoritesPage() {
    const {favorites, removeFromFavs, checkFavs} = useContext(FavoritesContext);


    return (
      <div>
        {favorites}
      </div>
    )


}
