import React, { useState } from 'react';
import { Card, Badge, Button, Row, Col } from 'react-bootstrap';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { useNavigate } from 'react-router-dom';
import { isMobile } from 'react-device-detect';

interface Quiz {
    _id: string;
    sourceFile: string;
    createdAt: string;
    type: string;
}

interface QuizListProps {
    quizs: {
        success: boolean;
        data: Quiz[];
    };
}

const formatRawDate = (isoString: string) => {
    const [date, time] = isoString.split('T');
    const [year, month, day] = date.split('-');
    const [hour, minute] = time.split(':');
    return `${year}.${month}.${day} ${hour}:${minute}`;
};

const QuizList: React.FC<QuizListProps> = ({ quizs }) => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil((quizs?.data?.length || 0) / itemsPerPage);

    const getCurrentPageData = () => {
        if (!quizs?.data) return [];
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return quizs.data.slice(startIndex, endIndex);
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const getQuizType = (type: string) => {
        switch (type) {
            case 'short':
                return '단답형';
            case 'multiple':
                return '객관식';
            case 'descriptive':
                return '서술형';
            case 'ox':
                return 'O/X';
            default:
                return type;
        }
    };

    if (!quizs?.data) {
        return <div>데이터를 불러오는 중...</div>;
    }

    return (
        <>
        {isMobile ? (
            <div>
                <Row className="g-3">
                {getCurrentPageData().map((quiz) => (
                    <Col xs={12} key={quiz._id}>
                        <Card className="shadow-sm" style={{ borderRadius: '12px' }}>
                            <Card.Body className="d-flex flex-column" style={{ padding: '1.2rem' }}>
                                <div className="d-flex flex-column flex-grow-1">
                                    <div className="fw-bold" style={{ fontSize: '1.1rem' }}>{quiz.sourceFile}</div>
                                    <div className="text-muted" style={{ fontSize: '0.95rem' }}>생성일: {formatRawDate(quiz.createdAt)}</div>
                                </div>
                                <div className="d-flex align-items-center gap-3 mt-3 justify-content-between">
                                    <Badge bg="info" text="dark" style={{ fontSize: '0.95rem', borderRadius: '12px', padding: '0.5em 1em' }}>{getQuizType(quiz.type)}</Badge>
                                    <Button variant="primary" onClick={() => navigate(`/quiz/${quiz._id}`)} style={{ minWidth: '60px' }}>보기</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
                </Row>
                <div className="d-flex justify-content-center gap-2 mt-3">
                <Button 
                    variant="outline-primary" 
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                >
                    이전
                </Button>
                <span className="align-self-center">
                    {currentPage} / {totalPages}
                </span>
                <Button 
                    variant="outline-primary" 
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                >
                    다음
                </Button>
            </div>
            </div>
        ) : (
            <div>
            <Row className="g-3">
                {getCurrentPageData().map((quiz) => (
                    <Col xs={12} key={quiz._id}>
                        <Card className="shadow-sm" style={{ borderRadius: '12px' }}>
                            <Card.Body className="d-flex align-items-center justify-content-between" style={{ padding: '1.2rem' }}>
                                <div className="d-flex flex-column flex-grow-1">
                                    <div className="fw-bold" style={{ fontSize: '1.1rem' }}>{quiz.sourceFile}</div>
                                    <div className="text-muted" style={{ fontSize: '0.95rem' }}>생성일: {formatRawDate(quiz.createdAt)}</div>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <Badge bg="info" text="dark" style={{ fontSize: '0.95rem', borderRadius: '12px', padding: '0.5em 1em' }}>{getQuizType(quiz.type)}</Badge>
                                    <Button variant="primary" onClick={() => navigate(`/quiz/${quiz._id}`)} style={{ minWidth: '60px' }}>보기</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
            <div className="d-flex justify-content-center gap-2 mt-3">
                <Button 
                    variant="outline-primary" 
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                >
                    이전
                </Button>
                <span className="align-self-center">
                    {currentPage} / {totalPages}
                </span>
                <Button 
                    variant="outline-primary" 
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                >
                    다음
                </Button>
            </div>
        </div>
        )}
        </>
        
    );
};

export default QuizList;
