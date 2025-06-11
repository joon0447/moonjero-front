import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Layout from './components/Layout';
import HomePage from './pages/Home/HomePage';
import ResultPage from './pages/Result/ResultPage';
import MultiplePage from './pages/Quiz/Multiple/MultiplePage';
import DescriptivePage from './pages/Quiz/Descriptive/DescriptivePage';
import ShortPage from './pages/Quiz/Short/ShortPage';
import OXPage from './pages/Quiz/OX/OXPage';
import { AuthProvider } from './context/AuthContext';
import NotFoundPage from './pages/NotFound/NotFoundPage';
import MyPage from './pages/Mypage/MyPage';
import UserQuiz from './pages/Quiz/User/UserQuiz';
import LoginPage from './pages/Login/LoginPage';
import NoticePage from './pages/Notice/Notice';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="quiz" element={<ResultPage />} />
            <Route path="quiz/:id" element={<UserQuiz />} />
            <Route path="quiz/multiple" element={<MultiplePage />} />
            <Route path="quiz/descriptive" element={<DescriptivePage />} />
            <Route path="quiz/short" element={<ShortPage />} />
            <Route path="quiz/ox" element={<OXPage />} />
            <Route path="mypage" element={<MyPage />} />
            <Route path="notice" element={<NoticePage />} />
          </Route>
          <Route path="/login/success" element={<div />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
