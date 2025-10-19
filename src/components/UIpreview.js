import React from 'react';
import './UIPreview.css';

function UIPreview({ config }) {
  const style = {
    fontFamily: config.fontFamily,
    fontSize: config.fontSize + 'px'
  };

  const buttonStyle = {
    backgroundColor: config.buttonColor,
    borderRadius: config.buttonRadius + 'px'
  };

  const contentStyle = {
    gap: config.spacing + 'px'
  };

  if (config.layout === 'alternate') {
    return (
      <div className="preview" style={style}>
        <div className="content" style={contentStyle}>
          <div className="images">
            <div className="img">Image 1</div>
            <div className="img">Image 2</div>
            <div className="img">Image 3</div>
          </div>
          <h2>Welcome Back</h2>
          <p>This layout puts images first, then content below.</p>
          <button style={buttonStyle}>Click Here</button>
        </div>
      </div>
    );
  }

  return (
    <div className="preview" style={style}>
      <div className="content" style={contentStyle}>
        <h2>Hello There</h2>
        <p>You can customize everything from the left panel and see changes here instantly.</p>
        <button style={buttonStyle}>Get Started</button>
        <div className="images">
          <div className="img">Image 1</div>
          <div className="img">Image 2</div>
          <div className="img">Image 3</div>
        </div>
      </div>
    </div>
  );
}

export default UIPreview;
