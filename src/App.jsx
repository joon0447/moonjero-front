import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Layout from './components/Layout';
import HomePage from './pages/Home/HomePage';
import ResultPage from './pages/Result/ResultPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="quiz/:id" element={<ResultPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
