import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import RecipeCard from './RecipeCard';

export default function CategoryRecipesList({ meals }) {
console.log(meals)

    const mealsList = meals.map(meal =>
        <Col key={meal.idMeal}>
            <RecipeCard meal={meal} />
        </Col>
    )

    return (
        <Container>
            <Row className='gy-4'>
                {mealsList}
            </Row>
        </Container>
    )
}