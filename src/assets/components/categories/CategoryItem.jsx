
import Card from 'react-bootstrap/Card';
import CardBody from 'react-bootstrap/esm/CardBody';
import CardImg from 'react-bootstrap/esm/CardImg';
import CardText from 'react-bootstrap/esm/CardText';
import CardTitle from 'react-bootstrap/esm/CardTitle';
import { Link } from 'react-router-dom';

// interface category{
//     id: Number;
//     category: String;
//     image: String = "https://www.themealdb.com/images/category/beef.png"
//     description: String;
// }

export default function CategoryItem({category}){

    return(
        <Card style={{ width: '20rem'}}>
        <CardImg variant='top'src={category.strCategoryThumb}/>
        <CardBody>
            <CardTitle><Link to={`/category/${category.strCategory}`}>{category.strCategory}</Link></CardTitle>
            <CardText style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{category.strCategoryDescription}</CardText>
        </CardBody>
        </Card>
    )
}