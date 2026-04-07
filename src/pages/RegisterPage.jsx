import {useState} from "react";
import { Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Axios } from "axios";
import Swal from "sweetalert2";
import AuthCard from "../components/AuthCard";

const RegisterPage = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setErrors([]);

        try {
            const res = await Axios.post("http://localhost:8000/api/register", formData);
            Swal.fire({
                icon: "success",
                title: "Register Success",
                text: "Go ahead sign in to your account",
                timer : 2000,
                showConfirmButton: false,
            });
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response.data?.errors);
            } else {
                const errorMsg = error.response?.data?.message || "Internal Server Error";
                Swal.fire({
                    icon: "error",
                    title: "Error Registration",
                    text: errorMsg,
                    timer: 2000,
                });
            }
        }
    };
    return (
    <AuthCard title="Register Form"> 
        <Form onSubmit={handleRegister}>  
            <Form.Group className="mb-3">   
                <Form.Label className="form-label">Name</Form.Label>
                <Form.Control isInvalid={!!errors.name} name="name" type="text" placeholder="Enter Your Name" onChange={handleChange}></Form.Control>
                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">   
                <Form.Label className="form-label">Email</Form.Label>
                <Form.Control isInvalid={!!errors.email} name="email" type="email" placeholder="Enter Your Email" onChange={handleChange}></Form.Control>
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">   
                <Form.Label className="form-label">Password</Form.Label>
                <Form.Control isInvalid={!!errors.password} name="password" type="password" placeholder="Enter Your Password" onChange={handleChange}></Form.Control>
                <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
                <Form.Label className="form-label">Confirm Password</Form.Label>
                <Form.Control isInvalid={!!errors.confirmPassword} name="confirmPassword" type="password" placeholder="Enter Your confirm password" onChange={handleChange}></Form.Control>
                <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
            </Form.Group>
            <Button variant="primary" className="w-100" type="submit">
                Register
            </Button>
        </Form>    
    </AuthCard>
    );
};

export default RegisterPage;