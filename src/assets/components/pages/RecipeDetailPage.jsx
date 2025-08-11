import { useParams } from "react-router-dom";
import useFetchAPI from "../../utils/customHooks/useFetchAPI";
import Ingredients from "../recipes/Ingredients";
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import Image from 'react-bootstrap/Image';

export default function RecipeDetailPage() {
    const { recipeID } = useParams();

    const { apiData, loading, error } = useFetchAPI(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeID}`);

    if (loading) return <p>Loading ...</p>
    if (error) return <p>Error: {error.message}</p>;
    if (apiData === null) return <p>Reloading page</p>

    const recipe = apiData.meals[0];

    return (
        <>
            <h1>{recipe.strMeal}</h1>
            <Container>
                <Row>
                    <Col>
                        <Image src={recipe.strMealThumb} rounded fluid />
                    </Col>
                    <Col>
                        <p>{recipe.strInstructions}</p>
                    </Col>
                    <Col>
                        <Ingredients recipe={recipe} />
                    </Col>
                </Row>
            </Container>
        </>
    )
}