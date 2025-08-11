import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";

export default function Ingredients({recipe}) {

    let ingredientsNumbers = [];
    let measuresNumbers = []
    for (let i=1; i <=20; i++){
        ingredientsNumbers.push(`strIngredient${i}`);
        measuresNumbers.push(`strMeasure${i}`)
    }

    let recipePairs = [];
    for (let i=0; i <20; i++){
        if(recipe[ingredientsNumbers[i]] !== '' && recipe[ingredientsNumbers[i]]!== null) {
            recipePairs.push({ingredient: recipe[ingredientsNumbers[i]], measure: recipe[measuresNumbers[i]]})
        }
    }
    
    const measurementsList = recipePairs.map ( (pair, index) => 
        <Row key={index}>
            <Col>{pair.ingredient}</Col>
            <Col>{pair.measure}</Col>
        </Row>
    )

    return(
        <Container>
            <h3> Ingredients </h3>
            {measurementsList}
        </Container>
    )
}