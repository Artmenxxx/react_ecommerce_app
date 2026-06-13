import React from "react";
import { Button, Container } from "react-bootstrap";

const Admin = () => {
    return (
        <Container className="d-flex flex-column">
            <Button>Добавить тип</Button>
            <Button>Бренд</Button>
            <Button>товар</Button>
        </Container>
    )
}
export default Admin;