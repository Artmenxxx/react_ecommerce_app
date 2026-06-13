import React, { useContext } from "react";
import { Context } from "../store/context";
import { observer } from "mobx-react-lite";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";


const BrandBar = observer(() => {
    const { products } = useContext(Context);
    return (
        <Row className="d-flex">
            {products.brands.map(brand =>
                <Col key={brand.id} xs="auto">
                <Card className="p-3"
                onClick={() => products.setSelectedBrand(brand)}
                style={{cursor:`pointer`}}
                >
                    {brand.name}
                </Card>
                </Col>
            )}
        </Row>
    )
});

export default BrandBar;
