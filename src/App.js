import React, { useState } from 'react';
import './App.css';
import UIPreview from './components/UIPreview';
import EditorPanel from './components/EditorPanel';

function App() {
  const [config, setConfig] = useState({
    fontFamily: 'Arial',
    fontSize: 16,
    buttonColor: '#0066cc',
    buttonRadius: 5,
    spacing: 10,
    layout: 'default'
  });

  const handleChange = (key, value) => {
    setConfig({...config, [key]: value});
  };

  return (
    <div className="app">
      <h1>UI Editor</h1>
      <div className="container">
        <EditorPanel config={config} onChange={handleChange} />
        <UIPreview config={config} />
      </div>
    </div>
  );
}

export default App;
