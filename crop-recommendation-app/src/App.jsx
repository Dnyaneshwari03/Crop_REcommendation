
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CropInfo from './pages/CropInfo';
import Recommendation from './pages/Recommendation';
import About from './pages/About';
import Login from './pages/Login';
import Layout from './pages/Layout';
import './App.css';


function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/crop-info" element={<CropInfo />} />
          <Route path="/recommendation" element={<Recommendation />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
