import React from 'react';
import './EditorPanel.css';

function EditorPanel({ config, onChange }) {
  return (
    <div className="editor">
      <h2>Settings</h2>
      
      <div className="group">
        <label>Font</label>
        <select value={config.fontFamily} onChange={(e) => onChange('fontFamily', e.target.value)}>
          <option>Arial</option>
          <option>Georgia</option>
          <option>Courier</option>
        </select>
      </div>

      <div className="group">
        <label>Font Size: {config.fontSize}px</label>
        <input 
          type="range" 
          min="12" 
          max="30" 
          value={config.fontSize}
          onChange={(e) => onChange('fontSize', e.target.value)}
        />
      </div>

      <div className="group">
        <label>Button Color</label>
        <input 
          type="color" 
          value={config.buttonColor}
          onChange={(e) => onChange('buttonColor', e.target.value)}
        />
      </div>

      <div className="group">
        <label>Button Radius: {config.buttonRadius}px</label>
        <input 
          type="range" 
          min="0" 
          max="25" 
          value={config.buttonRadius}
          onChange={(e) => onChange('buttonRadius', e.target.value)}
        />
      </div>

      <div className="group">
        <label>Spacing: {config.spacing}px</label>
        <input 
          type="range" 
          min="5" 
          max="40" 
          value={config.spacing}
          onChange={(e) => onChange('spacing', e.target.value)}
        />
      </div>

      <div className="group">
        <label>Layout</label>
        <div className="buttons">
          <button 
            className={config.layout === 'default' ? 'active' : ''}
            onClick={() => onChange('layout', 'default')}
          >
            Default
          </button>
          <button 
            className={config.layout === 'alternate' ? 'active' : ''}
            onClick={() => onChange('layout', 'alternate')}
          >
            Alternate
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditorPanel;
