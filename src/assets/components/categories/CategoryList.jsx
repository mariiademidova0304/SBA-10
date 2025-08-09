import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CategoryItem from './CategoryItem';
import useFetchAPI from '../../utils/customHooks/useFetchAPI';

export default function CategoryList() {
    const { apiData, loading, error } = useFetchAPI('https://www.themealdb.com/api/json/v1/1/categories.php');

    if (loading) return <p>Loading ...</p>
    if (error) return <p>Error: {error.message}</p>;
    if (apiData === null) return <p>Reloading page</p>

    const categories = apiData.categories;

    const categoriesList = categories.map ( category => 
        <Col key={category.idCategory}>
            <CategoryItem category={category}/>
        </Col>
    )

    return(
        <Container>
            <Row className='gy-4'>
                {categoriesList}
            </Row>
        </Container>
    )
}