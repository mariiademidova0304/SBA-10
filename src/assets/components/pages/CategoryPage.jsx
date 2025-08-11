import useFetchAPI from '../../utils/customHooks/useFetchAPI';
import { useParams } from 'react-router-dom';
import CategoryRecipesList from '../recipes/CategoryRecipesList';

export default function CategoryPage() {
    const { categoryName } = useParams();

    const { apiData, loading, error } = useFetchAPI(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);

    if (loading) return <p>Loading ...</p>
    if (error) return <p>Error: {error.message}</p>;
    if (apiData === null) return <p>Reloading page</p>

    console.log(apiData)
    console.log(apiData.meals)
    const meals = apiData.meals;


    return (
        <>
            <h1>Meals in Category: {categoryName}</h1>
            <CategoryRecipesList meals={meals}/>
        </>
    )
}