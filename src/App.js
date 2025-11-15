import React from 'react';
import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="content-wrapper">
        <Main />
      </div>
      <Footer />
    </div>
  );
}

export default App;