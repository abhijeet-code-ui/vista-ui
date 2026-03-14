import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Immediate logging to document body
const logToScreen = (msg: string, color: string = 'gray') => {
  const logDiv = document.createElement('div');
  logDiv.style.color = color;
  logDiv.style.fontSize = '10px';
  logDiv.style.fontFamily = 'monospace';
  logDiv.innerText = `[${new Date().toLocaleTimeString()}] ${msg}`;
  document.body.appendChild(logDiv);
}

logToScreen('Initialization started...', 'white');

window.onerror = (msg, _url, line, col, error) => {
  logToScreen(`FATAL ERROR: ${msg} at ${line}:${col}`, 'red');
  console.error(error);
  return false;
};

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    logToScreen('ERROR: Root element not found', 'red');
  } else {
    logToScreen('Root element found. Rendering App...', 'lime');
    const root = createRoot(rootElement);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
    logToScreen('Render call completed.', 'cyan');
  }
} catch (err: any) {
  logToScreen(`CATCH ERROR: ${err.message}`, 'orange');
  console.error(err);
}
