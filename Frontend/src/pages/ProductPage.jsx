import React from "react";
import { Col, Container, Row, Image as BootstrapImage, Card, Button } from "react-bootstrap";

const ProductPage = () => {
    const product = { id: 1, name: "Goldfish", typeId: 1, brandId: 1, price: 5.99, rating: 60, img: "..." };
    const description = [
        {id:1, title:'Тест',description:"66656uf"},
        {id:6, title:'Тест',description:"66656uf"},
        {id:2, title:'Тест',description:"66656uf"},
        {id:3, title:'Тест',description:"66656uf"},
        {id:4, title:'Тест',description:"66656uf"},
        {id:5, title:'Тест',description:"66656uf"}
    ]
        
    

    return (
        <Container className="mt-3">
            <Row>
                <Col md={4}>
                    <BootstrapImage width={300} height={300} src={product.img}/>
                </Col>
                <Col md={4}>
                    <Row>
                        <h2>{product.name}</h2>
                        <div className="d-flex align-items-center justify-content-center">
                            {product.rating}
                        </div>
                        <Card>
                        <h3>{product.price}</h3>
                        <Button variant={"outline-dark"}>Добавить в корзину</Button>
                    </Card>
                    </Row>
                </Col>
                <Col>
                    <Card className="text-start">
                        {description.map(
                            info => info.description).join("/")
                        }
                    </Card>
                </Col>
                <Row className="d-flex flex-column m-3 bg-light" style= {{width: 300, height: 200, overflowY: 'auto'}}>
                    {description.map(info =>
                        <Row key={info.id}>
                            {info.title}:{info.description}
                        </Row>
                    )}
                </Row>
                 
            </Row>
        </Container>
    );
}
export default ProductPage;