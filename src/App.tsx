import './index.css';
import './App.css';
import DemoPage from './DemoPage';

function App() {
  return (
    <div className="App">
      <header className="TopHeader">
        Netheron
      </header>
      <main className="App-content">
        <DemoPage />
      </main>
      <footer className="App-footer">
        <div className="Footer-content">
          <div className="Footer-section">
            <h3>Social Media</h3>
            <div className="Footer-links">
              <p>
                <a href="https://x.com/NetheronSpace" target="_blank" rel="noopener noreferrer">
                  <svg className="Footer-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                  Twitter
                </a>
              </p>
              <p>
                <a href="https://github.com/NetheronSpace" target="_blank" rel="noopener noreferrer">
                  <svg className="Footer-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.492.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd"></path></svg>
                  GitHub
                </a>
              </p>
              <p>
                <a href="https://www.facebook.com/profile.php?id=61580202083628" target="_blank" rel="noopener noreferrer">
                  <svg className="Footer-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  Facebook
                </a>
              </p>
            </div>
          </div>
          <div className="Footer-section">
            <h3>Contacto</h3>
            <p style={{ display: 'flex', alignItems: 'center' }}>
              <svg className="Footer-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 4.5h21A1.5 1.5 0 0 1 24 6v12a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 18V6A1.5 1.5 0 0 1 1.5 4.5zM21 5.75H3a.25.25 0 0 0-.25.25v.445l9.06 6.12a1.75 1.75 0 0 0 2.38 0l9.06-6.12v-.445A.25.25 0 0 0 21 5.75zM22.5 18V7.596l-9.534 6.44a3.25 3.25 0 0 1-3.86 0L1.5 7.596V18a.5.5 0 0 0 .5.5h20a.5.5 0 0 0 .5-.5z"/></svg>
              <span>contact@netheron.space</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App