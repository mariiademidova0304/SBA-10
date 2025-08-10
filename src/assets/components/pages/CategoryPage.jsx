import useFetchAPI from '../../utils/customHooks/useFetchAPI';
import { useParams } from 'react-router-dom';

export default function CategoryPage() {
    const { categoryName } = useParams();
    console.log(categoryName)

    const { apiData, loading, error } = useFetchAPI(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`);

    if (loading) return <p>Loading ...</p>
    if (error) return <p>Error: {error.message}</p>;
    if (apiData === null) return <p>Reloading page</p>

    const meals = apiData.meals;
    console.log(apiData);
    console.log(meals);


    return (
        <>
            <h1>Meals</h1>
            <div>{JSON.stringify(meals)}</div>
        </>
    )
}