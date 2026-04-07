import { Container, Table, Card } from "react-bootstrap";
import NavbarComponent from "../components/NavbarComponent";
import { Col, Row } from "react-bootstrap";

const DashboardPage = async() => {
    return (
        <>
            <NavbarComponent />
            <Container>
                <Row>
                    <Col md={12}>
                    <Card.Body className="shadow-sm border-0 mt-3">
                        <h3>Data Pengguna</h3>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </Table>
                    </Card.Body>
                    </Col>
                </Row>
            </Container>
        </>
    )
};

export default DashboardPage;