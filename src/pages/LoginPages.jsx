import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import axios from "axios";
import Swal from "sweetalert2";
import AuthCard from "../components/AuthCard";
import { Link, useNavigate } from "react-router-dom";

const LoginPages = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        });

    const [errors, setErrors] = useState({});
    const handleChange = (e) => {setFormData({...formData,[e.target.name]: e.target.value});
    };

    const handleLogin = async (e) => {
        event.preventDefault();
        setErrors([]);

        try {
            const res = await axios.post("http://localhost:8000/api/login", formData);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.data));

            Swal.fire({
                icon: "success",
                title: "Login Success",
                text: res.data?.message || "Welcome",
                timer : 2000,
                showConfirmButton: false,
            });
            navigate("/dashboard");
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data?.errors);
            } else if (error.response && error.response.status === 401) {
                Swal.fire({
                    icon: "warning",
                    title: "Login Failed",
                    text: error.response.data?.message || "Please check your email or password",
                    timer: 2000,
                });
            }
        }
    };

    return (
    <AuthCard title="Login Form"> 
        <Form onSubmit={handleLogin}>  
            <Form.Group className="mb-3">   
                <Form.Label className="form-label">Email</Form.Label>
                <Form.Control isInvalid={!!errors.email} name="email" onChange={handleChange} type="email" placeholder="Enter Your Email"></Form.Control>
            </Form.Group>
            <Form.Group className="mb-3">   
                <Form.Label className="form-label">Password</Form.Label>
                <Form.Control isInvalid={!!errors.password} name="password" onChange={handleChange} type="password" placeholder="Enter Your Password"></Form.Control>
            </Form.Group>
            <Button variant="primary" className="w-100" type="submit">
                Login
            </Button>
            <div className="text-center">
                <small>
                    Don't have an account ? <Link to="/register">Register</Link>
                </small>
            </div>
        </Form>    
    </AuthCard>
    );
};

export default LoginPages;