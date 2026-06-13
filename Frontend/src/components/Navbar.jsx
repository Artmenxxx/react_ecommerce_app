import React from "react";
import { useContext } from "react";
import { Context } from "../store/context";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink } from "react-router-dom";
import { ADMIN_ROUTE, LOGIN_ROUTE, SHOP_ROUTE } from "../utils/consts";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";


const NavBar = observer( () => {
    const {user} = useContext(Context)
    const navigate = useNavigate()
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <NavLink  style={{color:"black"}} to = {SHOP_ROUTE}>Мир рыбалки</NavLink>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action2">Home</Nav.Link>
            <Nav.Link href="#action2">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action2">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex" style={{width: "45%"}}>
            <Form.Control
              type="search"
              placeholder="Поиск"
              aria-label="Search"
            />
            <Button variant="outline-dark me-5">Поиск</Button>
          </Form>
          {user.isAuth ?
            <Nav className="ml-auto">
              <Button variant="outline-dark me-1" onClick={() => navigate(LOGIN_ROUTE)}>Выйти</Button>
              <Button variant="outline-dark me-1">Корзина</Button>
              <Button variant="outline-dark me-1" onClick={() => navigate(ADMIN_ROUTE)}>Админ панель</Button>
            </Nav>
            :
            <Nav className="ml-auto">
              <Button variant="outline-dark me-1" onClick={() => user.setIsAuth(true)}>Авторизация</Button>
            </Nav>
          }
          
          
        </Navbar.Collapse>
      </Container>
    </Navbar>
    )
})

export default NavBar;
