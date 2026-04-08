import {useState, useEffect} from "react";
import { Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Axios } from "axios";
import Swal from "sweetalert2";
import AuthCard from "../components/AuthCard";
import api from "../utils/api";

const RegisterPage = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role_id: ""
    });

    const [roles, setRoles] = useState([]);
    const [errors, setErrors] = useState({});

    // Fetch roles saat component mount
    const fetchRoles = async () => {
        try {
            const res = await api.get("/roles");
            setRoles(res.data?.data || []);
        } catch (error) {
            console.log("Failed to fetch roles:", error);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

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
            const payload = {
                ...formData,
                role_id: formData.role_id ? parseInt(formData.role_id) : null,
            };

            const res = await Axios.post("http://localhost:8000/api/register", payload);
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
            <Form.Group className="mb-3">
                <Form.Label className="form-label">Role</Form.Label>
                <Form.Select
                    name="role_id"
                    value={formData.role_id}
                    onChange={handleChange}
                    isInvalid={!!errors.role_id}
                >
                    <option value="">-- Pilih Role --</option>
                    {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                            {role.name}
                        </option>
                    ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">{errors.role_id}</Form.Control.Feedback>
            </Form.Group>
            <Button variant="primary" className="w-100" type="submit">
                Register
            </Button>
        </Form>    
    </AuthCard>
    );
};

export default RegisterPage;