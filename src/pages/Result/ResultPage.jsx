import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import './ResultPage.css';
import { url } from '../../function/url';

const ResultPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const checkId = async () => {
            try {
                const response = await fetch(`${url}/api/check/${id}`);
                if (!response.ok) {
                    // id가 DB에 없으면 홈으로 리다이렉션
                    navigate('/', { replace: true });
                    console.log('id가 DB에 없습니다.');
                }
            } catch (error) {
                console.error('ID 확인 중 오류 발생:', error);
                navigate('/', { replace: true });
            }
        };

        checkId();
    }, [id, navigate]);

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">생성된 문제</h2>
            <Row>
                <Col md={8} className="mx-auto">
                    <Card className="mb-4">
                        <Card.Body>
                            <h5 className="card-title">문제 1</h5>
                            <p className="card-text">
                                여기에 생성된 문제가 표시됩니다.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ResultPage;
