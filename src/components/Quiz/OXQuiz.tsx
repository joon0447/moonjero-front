import React, { useState } from 'react';
import { Card, ProgressBar, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

interface QuizItem {
    answer: string;
    explanation: string;
    number: number;
    question: string;
}

interface QuizData {
    data: QuizItem[];
}

interface OXQuizProps {
    quizData: QuizData;
}

const OXQuiz: React.FC<OXQuizProps> = ({ quizData }) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const navigate = useNavigate();

    if (!quizData || !quizData.data || quizData.data.length === 0) {
        return <div>문제가 없습니다.</div>;
    }

    const currentQuiz = quizData.data[currentIdx];
    const total = quizData.data.length;
    const progress = Math.round(((currentIdx + 1) / total) * 100);
    const isLastQuestion = currentIdx === total - 1;

    const handleSelect = (answer: string) => {
        if (!showResult) setSelected(answer);
    };

    const handleConfirm = () => {
        if (selected) setShowResult(true);
    };

    const handleNext = () => {
        setSelected(null);
        setShowResult(false);
        setCurrentIdx((prev) => prev + 1);
    };

    const handlePrev = () => {
        setSelected(null);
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
            <div className="d-flex justify-content-center gap-3 mb-4">
                <Button 
                    variant={selected === 'O' ? 'primary' : 'outline-primary'}
                    onClick={() => handleSelect('O')}
                    disabled={showResult}
                    style={{
                        padding: '10px 24px',
                        borderRadius: '8px',
                        fontWeight: 500,
                        minWidth: '100px'
                    }}
                >
                    O
                </Button>
                <Button 
                    variant={selected === 'X' ? 'primary' : 'outline-primary'}
                    onClick={() => handleSelect('X')}
                    disabled={showResult}
                    style={{
                        padding: '10px 24px',
                        borderRadius: '8px',
                        fontWeight: 500,
                        minWidth: '100px'
                    }}
                >
                    X
                </Button>
            </div>

            {showResult && (
                <div className="mb-3">
                    {selected === currentQuiz.answer ? (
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
                        className="px-5"
                        style={{
                            backgroundColor: '#0d6efd',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '10px 24px',
                            fontWeight: 500,
                            opacity: selected ? 1 : 0.5,
                            cursor: selected ? 'pointer' : 'not-allowed'
                        }}
                        onClick={handleConfirm}
                        disabled={!selected}
                    >
                        확인하기
                    </Button>
                ) : (
                    <Button
                        className="px-5"
                        style={{
                            backgroundColor: '#0d6efd',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '10px 24px',
                            fontWeight: 500
                        }}
                        onClick={isLastQuestion ? handleGoHome : handleNext}
                    >
                        {isLastQuestion ? '홈으로 돌아가기' : '다음 문제'}
                    </Button>
                )}
            </div>
        </Card>
    );
};

export default OXQuiz;
