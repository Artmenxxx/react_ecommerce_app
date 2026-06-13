import React, { useContext } from "react";
import { Context } from "../store/context";
import ListGroup from "react-bootstrap/ListGroup";
import { observer } from "mobx-react-lite";

const TypeBar = observer(() => {
    const { products } = useContext(Context);

    return (
        <ListGroup>
            {products.types.map( type =>
                <ListGroup.Item
                action
                variant="outline-dark"
                style={{cursor:'pointer'}}
                active = {type.id ===products.selectedType.id}
                onClick={() => products.setSelectedType(type)}
                key={type.id}
                >
                    {type.name}
                </ListGroup.Item>
            )}
        </ListGroup>
    );
});

export default TypeBar;
