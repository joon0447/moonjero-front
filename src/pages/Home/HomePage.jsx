import { Row, Col, Form, Image, Card, Container, Button } from "react-bootstrap";
import './HomePage.css';
import pdfIcon from '../../assets/icons/pdf-icon.png';
import { useState, useCallback } from 'react';
import { parseText } from '../../function/parse/parseText';
import Spinner from "../../assets/spinner.gif";
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        
        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
            console.log('Uploaded file:', file.name);
        } else {
            alert('PDF 파일만 업로드 가능합니다.');
        }
    }, []);

    // 파일 업로드  
    const handleFileSelect = useCallback((e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
            console.log('Selected file:', file.name);
        } else {
            alert('PDF 파일만 업로드 가능합니다.');
        }
    }, []);

    // 문제 생성하기 버튼 클릭 시 
    const handleGenerateQuestions = useCallback(async (e) => {
        e.stopPropagation();
        if (!selectedFile) return;

        try {
            setIsLoading(true);
            const result = await parseText(selectedFile);
            console.log('문제 생성 결과:', result);
            navigate(`/quiz`, { state: { fileData: result.data } });
        } catch (error) {
            console.error('문제 생성 중 오류 발생:', error);
            alert('문제 생성 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    }, [selectedFile, navigate]);

    return (
        <>
            {isLoading && (
                <div 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1000,
                        cursor: 'not-allowed'
                    }}
                >
                    <img src={Spinner} alt="로딩 중..." style={{ width: '100px', height: '100px' }} />
                    <span className="fontS-18 fontW-600 C-white">문제 생성 중...</span>
                </div>
            )}
            <div className="d-flex flex-column align-items-center justify-content-center mt-5">
                <div className="text-center mb-3">
                    <h1 className="display-5 fw-bold">PDF를 업로드하면 문제를 만들어 드립니다</h1>
                    <p className="C-80"><span className="C-blue fontW-600">문제로</span>는 AI 기반 학습 도우미입니다. 학습 자료 PDF 파일을 업로드하면 문제를 만들어 드립니다.</p>
                </div>
                <div 
                    className={`border-dashed p-5 d-flex flex-column align-items-center justify-content-center mb-3 ${isDragging ? 'dragging' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('fileInput').click()}
                    style={{ cursor: 'pointer' }}
                > 
                    <input
                        type="file"
                        id="fileInput"
                        accept=".pdf"
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                    <Image src={pdfIcon} alt="PDF 아이콘" className="mb-3 pdf-icon"/>
                    <p className="text-dark fontS-16 fontW-500">
                        {selectedFile ? selectedFile.name : 'PDF 파일을 드래그하거나 클릭하여 업로드하세요.'}
                    </p>
                    <span className="C-80 fontS-12">지원 파일 형식 : PDF</span>
                    {selectedFile && (
                    <Button 
                        variant="primary" 
                        className="mt-3 fontS-14 fontW-500"
                        onClick={handleGenerateQuestions}
                        disabled={isLoading}
                    >
                        {isLoading ? '문제 생성 중...' : '문제 생성하기'}
                    </Button>
                    )}
                </div>
                <span className="fontS-18 fontW-600">사용 방법</span>
                <Row className="mt-5">
                    <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                            <span className="number-box mb-3 fontS-14 fontW-400">1</span>
                            <span className="fontS-14 fontW-500">PDF 업로드</span>
                            <span className="fontS-12 C-80">학습 자료 PDF 파일을 업로드합니다.</span>
                        </div>
                    </Col>
                    <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                            <span className="number-box mb-3 fontS-14 fontW-400">2</span>
                            <span className="fontS-14 fontW-500">AI 분석</span>
                            <span className="fontS-12 C-80">AI가 내용을 분석하고 핵심 개념을 추출합니다.</span>
                        </div>
                    </Col>
                    <Col md={4} className="d-flex flex-column align-items-center justify-content-center h-100">
                        <div className="d-flex flex-column align-items-center justify-content-center h-100">
                            <span className="number-box mb-3 fontS-14 fontW-400">3</span>
                            <span className="fontS-14 fontW-500">문제 생성</span>
                            <span className="fontS-12 C-80">다양한 유형의 문제가 자동으로 생성됩니다.</span>
                        </div>
                    </Col>
                </Row>
            </div>
        </>
    );
}

export default HomePage;