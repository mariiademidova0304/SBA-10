import Card from 'react-bootstrap/Card';
import CardBody from 'react-bootstrap/esm/CardBody';
import CardImg from 'react-bootstrap/esm/CardImg';
import CardTitle from 'react-bootstrap/esm/CardTitle';
import { Link } from 'react-router-dom';


export default function RecipeCard ({meal}){

    return(
        <Card style={{ width: '20rem'}}>
        <CardImg variant='top'src={meal.strMealThumb}/>
        <CardBody>
            <CardTitle><Link to={`/recipe/${meal.idMeal}`}>{meal.strMeal}</Link></CardTitle>
        </CardBody>
        </Card>
    )
}