import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import Layout from './components/Layout';
import HomePage from './pages/Home/HomePage';


function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Layout />} />
          <Route index element={<HomePage />} />
      </Routes>
    </Router>
  )
}

export default App
