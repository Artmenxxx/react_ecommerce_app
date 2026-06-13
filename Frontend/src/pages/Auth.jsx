import React from "react";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { NavLink, useLocation } from "react-router-dom"; // 🛠️ добавили NavLink
import { GoogleLogin } from '@react-oauth/google'; // если OAuth используешь
import { LOGIN_ROUTE, REGISTRATION_ROUTE } from "../utils/consts";


const Auth = () => {
    const location = useLocation()
    const islogin = location.pathname === LOGIN_ROUTE 

    return (
        <Container
            className="d-flex justify-content-center align-items-center"
            style={{ height: window.innerHeight - 54 }}
        >
            <Card style={{ width: 600 }} className="p-5">
                <Form>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        
                        <Form.Label> {islogin ? `Авторизация` : "Регистрация"}</Form.Label>
                        {!islogin && (
                            <>
                            <Form.Group className="mb-3" controlId="formFirstName">
                                <Form.Control type="text" placeholder="Имя" />
                            </Form.Group>
                            </>
                        )}
                        <Form.Control type="email" placeholder="Enter email" />
                        
                    </Form.Group>
                    
                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    
                    <Button variant="primary" type="submit" style={{ width: "100%" }}>
                        Submit
                    </Button>

                    <Form.Text className="d-block mt-2">
                        {
                            islogin ? (
                            <>
                                Нет аккаунта?{" "}
                                <NavLink to={REGISTRATION_ROUTE}>Зарегистрироваться</NavLink>

                            </>
                            ) : (
                            <>
                                Уже есть аккаунт?{" "}
                                <NavLink to={LOGIN_ROUTE}>Войти</NavLink>
                            </>
                            )
                        }
                        </Form.Text>

                    <Form.Text className="text-muted">
                        Мы никогда не передадим ваш email кому-либо ещё.
                    </Form.Text>
                </Form>

                <div className="mt-3 d-grid gap-2">
                    <Button
                        variant="light"
                        style={{
                            border: "1px solid #ccc",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                        }}
                    >
                       
                        Войти через Google
                    </Button>
                </div>
            </Card>
        </Container>
    );
};

export default Auth;
