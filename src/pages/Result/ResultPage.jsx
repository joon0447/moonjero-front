import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Image, Form } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import './ResultPage.css';
import pdfIcon from '../../assets/icons/pdf-icon.png';
import { url } from '../../function/url';

const ResultPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(null);
    const [selectedType, setSelectedType] = useState('객관식');

    const questionTypes = [
        { id: 'type-objective', value: '객관식', label: '객관식' },
        { id: 'type-descriptive', value: '서술형', label: '서술형' },
        { id: 'type-ox', value: 'OX', label: 'OX' },
        { id: 'type-short', value: '단답형', label: '단답형' }
    ];

    useEffect(() => {
        const fetchQuizData = async () => {
            try {
                const response = await fetch(`${url}/api/check/${id}`);
                if (!response.ok) {
                    navigate('/', { replace: true });
                    console.log('id가 DB에 없습니다.');
                    return;
                }
                const data = await response.json();
                console.log(data);
                setQuizData(data.data);
            } catch (error) {
                console.error('데이터 로딩 중 오류 발생:', error);
                navigate('/', { replace: true });
            }
        };

        fetchQuizData();
    }, [id, navigate]);

    const handleTypeChange = (e) => {
        setSelectedType(e.target.value);
        console.log(e.target.value);
    };

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-2 fontW-600">PDF 분석이 완료되었습니다</h2>
            <p className="text-center mb-4 fontW-400 C-80">AI가 분석한 내용을 바탕으로 문제가 생성되었습니다.</p>
            <div className="info-card p-4 mb-5">
                <div className="d-flex align-items-center">
                    <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon me-3"/>
                    <div className="d-flex flex-column">
                        <h5 className="fontW-600 mb-2">{quizData?.sourceFile}</h5>
                        <span className="fontS-12 C-80">파일 크기 : {(quizData?.fileSize / 1024 / 1024).toFixed(2)} MB</span>
                        <span className="fontS-12 C-80">페이지 수 : {quizData?.pageCount} 페이지</span>
                    </div>
                </div>
            </div>
            <div className="problem-card d-flex flex-column justify-content-start p-4">
                <div className="d-flex flex-column align-items-start w-100">
                    <span className="fontW-600 mb-2 fontS-16">문제 유형 선택</span>
                    <p className="fontS-12 C-80 mb-2 C-80">생성하려는 문제 유형을 선택해주세요</p>
                    <Form className='w-100 mt-4'>
                        <div className="d-flex flex-column gap-2">
                            {questionTypes.map((type) => (
                                <Form.Check
                                    key={type.id}
                                    type="radio"
                                    id={type.id}
                                    name="questionType"
                                    label={type.label}
                                    value={type.value}
                                    checked={selectedType === type.value}
                                    onChange={handleTypeChange}
                                    className="custom-radio"
                                />
                            ))}
                        </div>
                    </Form>
                </div>
                <div className="d-flex justify-content-center mt-4">
                    <button className='btn-blue' type="button">
                        생성하기
                    </button>   
                </div> 
            </div>
        </Container>
    );
};

export default ResultPage;
