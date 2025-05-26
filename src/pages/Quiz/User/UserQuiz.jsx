import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { url } from '../../../function/url';
import MultpleQuiz from '../../../components/Quiz/MultipleQuiz';
import OXQuiz from '../../../components/Quiz/OXQuiz';
import ShortQuiz from '../../../components/Quiz/ShortQuiz';
import DescriptiveQuiz from '../../../components/Quiz/DescriptiveQuiz';

const UserQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quizData, setQuizData] = useState(null);
    const [type, setType] = useState(null);
    useEffect(() => {
        const fetchQuizData = async () => {
            try {
                const response = await fetch(`${url}/api/quiz/${id}`, {
                    method: 'GET',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                if (!response.ok) {
                    throw new Error('퀴즈 데이터를 가져오는데 실패했습니다.');
                }

                const data = await response.json();
                setType(data.type);
                setQuizData(data);
                console.log(data.type);
                console.log(data);
            } catch (error) {
                console.error('퀴즈 데이터를 가져오는 중 오류가 발생했습니다:', error);
                navigate('/quiz', { replace: true });
            }
        };

        fetchQuizData();
    }, [id, navigate]);

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-5 fontW-600">퀴즈</h2>
            {quizData && (
                <div className="quiz-container">
                    
                    {type === 'multiple' && <MultpleQuiz quizData={quizData} />}
                    {type === 'ox' && <OXQuiz quizData={quizData} />}
                    {type === 'short' && <ShortQuiz quizData={quizData} />}
                    {type === 'descriptive' && <DescriptiveQuiz quizData={quizData} />}
                </div>
            )}
        </Container>
    );
};

export default UserQuiz;
