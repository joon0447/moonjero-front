import React, { useState } from 'react';
import { Card, Button, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

interface QuizData {
    data: {
        question: string;
        answer: string;
        explanation: string;
    }[];
}

interface ShortQuizProps {
    quizData: QuizData;
}

const ShortQuiz: React.FC<ShortQuizProps> = ({ quizData }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [answer, setAnswer] = useState('');
    const [showResult, setShowResult] = useState(false);
    const navigate = useNavigate();

    if (!quizData || !quizData.data || quizData.data.length === 0) {
        return <div>문제가 없습니다.</div>;
    }

    const currentQuiz = quizData.data[currentIdx];
    const total = quizData.data.length;
    const progress = Math.round(((currentIdx + 1) / total) * 100);
    const isLastQuestion = currentIdx === total - 1;

    const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!showResult) setAnswer(e.target.value);
    };

    const handleConfirm = () => {
        if (answer.trim()) setShowResult(true);
    };

    const handleNext = () => {
        setAnswer('');
        setShowResult(false);
        setCurrentIdx((prev) => prev + 1);
    };

    const handlePrev = () => {
        setAnswer('');
        setShowResult(false);
        setCurrentIdx((prev) => prev - 1);
    };

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <Card className="p-4 mb-4" style={{ border: 'none', borderRadius: '16px', boxShadow: '0 2px 8px #eee' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
                <div className="d-flex align-items-center gap-2">
                    <span className="fontS-14 fontW-500">문제 {currentIdx + 1}/{total}</span>
                    {currentIdx > 0 && (
                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={handlePrev}
                            style={{
                                padding: '4px 8px',
                                fontSize: '12px',
                                borderWidth: '1px',
                                borderRadius: '6px'
                            }}
                        >
                            이전 문제
                        </Button>
                    )}
                </div>
                <span className="fontS-12 C-80">진행률: {progress}%</span>
            </div>
            <ProgressBar now={progress} style={{ height: '6px', marginBottom: '18px', borderRadius: '8px' }} />
            <div className="mb-3 fontW-600" style={{ fontSize: '1.1rem' }}>
                {currentQuiz.question}
            </div>
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    value={answer}
                    onChange={handleAnswerChange}
                    placeholder="답을 입력하세요"
                    disabled={showResult}
                    style={{
                        padding: '12px',
                        borderRadius: '8px',
                        border: '1px solid #ddd',
                        fontSize: '1rem'
                    }}
                />
            </div>
            {showResult && (
                <div className="mb-3">
                    {answer.trim().toLowerCase() === currentQuiz.answer.toLowerCase() ? (
                        <div className="text-success fontW-600 mb-1">정답입니다!</div>
                    ) : (
                        <div className="text-danger fontW-600 mb-1">오답입니다.</div>
                    )}
                    <div className="fontS-14 C-80">정답: <b>{currentQuiz.answer}</b></div>
                    <div className="fontS-13 mt-2">{currentQuiz.explanation}</div>
                </div>
            )}
            <div className="d-flex justify-content-center">
                {!showResult ? (
                    <Button
                        variant="primary"
                        onClick={handleConfirm}
                        disabled={!answer.trim()}
                        style={{
                            padding: '8px 24px',
                            borderRadius: '8px',
                            fontWeight: 500
                        }}
                    >
                        확인
                    </Button>
                ) : (
                    <Button
                        variant="primary"
                        onClick={isLastQuestion ? handleGoHome : handleNext}
                        style={{
                            padding: '8px 24px',
                            borderRadius: '8px',
                            fontWeight: 500
                        }}
                    >
                        {isLastQuestion ? '홈으로 돌아가기' : '다음 문제'}
                    </Button>
                )}
            </div>
        </Card>
    );
};

export default ShortQuiz;
