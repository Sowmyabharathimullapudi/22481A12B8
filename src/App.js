// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { useEffect } from 'react';
import './App.css';
import { log } from './logger';

function App() {
  useEffect(() => {
    log("frontend", "info", "api", "App loaded (useEffect)");
  }, []);

  const handleClick = () => {
    log("frontend", "debug", "api", "User clicked the Log button");
  };

  const simulateError = () => {
    try {
      // Simulating an error safely
      throw new Error("This is a test error for logging");
    } catch (err) {
      log("frontend", "error", "api", `Error occurred: ${err.message}`);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <p>Edit <code>src/App.js</code> and save to reload.</p>

        <button onClick={handleClick}>
          Click to Send Log
        </button>

        <button onClick={simulateError} style={{ marginTop: '10px' }}>
          Simulate Error
        </button>

        <a
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
          style={{ marginTop: '20px' }}
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
