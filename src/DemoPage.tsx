import React, { useState } from 'react';
import './DemoPage.css';

const DemoPage: React.FC = () => {
  const [usdcCopyText, setUsdcCopyText] = useState('Copy Address');
  const [btcCopyText, setBtcCopyText] = useState('Copy Address');
  const [ethCopyText, setEthCopyText] = useState('Copy Address');

  const handleCopy = (address: string, setText: React.Dispatch<React.SetStateAction<string>>) => {
    navigator.clipboard.writeText(address).then(() => {
      setText('Copied!');
      setTimeout(() => setText('Copy Address'), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      try {
        const textArea = document.createElement('textarea');
        textArea.value = address;
        textArea.style.position = 'fixed';
        textArea.style.top = '-9999px';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setText('Copied!');
        setTimeout(() => setText('Copy Address'), 2000);
      } catch (fallbackErr) {
        console.error('Fallback copy failed: ', fallbackErr);
        setText('Failed!');
        setTimeout(() => setText('Copy Address'), 2000);
      }
    });
  };

  return (
    <div className="DemoPageContainer">
      <div className="DemoCard">
        <div className="DemoCard-content">
          <header className="DemoCard-header">
            <h1 className="DemoCard-main-title">DRAXION</h1>
            <p className="DemoCard-subtitle">End-to-End Encrypted Storage Platform.</p>
          </header>

          <main className="DemoCard-body">
            <div className="FeaturesGrid">
              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V7.125a3.75 3.75 0 00-7.5 0v3.375M6 10.5h12a2.25 2.25 0 012.25 2.25v6a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-6A2.25 2.25 0 016 10.5z" /></svg>
                </div>
                <h3>End-to-End Encryption</h3>
                <p>All your information is encrypted on your device. We use a hybrid scheme of AES-128 and RSA-OAEP for maximum security.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.412 15.655L9.75 21.75l3.745-4.012M9.257 13.5H3.75l2.659-2.849m2.048-2.194L14.25 2.25 12 10.5h8.25l-4.707 5.043M8.457 8.457L3 3m5.457 5.457l7.086 7.086m0 0L21 21" /></svg>
                </div>
                <h3>Key Sharding</h3>
                <p>Implements Shamir's Secret Sharing to split master keys, preventing a single point of failure.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
                </div>
                <h3>User Authentication</h3>
                <p>User registration and login system to ensure only you can access your encrypted file manager.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg>
                </div>
                <h3>Full Key Control</h3>
                <p>Key generation and management is always performed client-side, ensuring they never leave your control.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
                </div>
                <h3>Secure File Sharing</h3>
                <p>Share files and folders securely with other users, maintaining end-to-end encryption at all times.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0a48.11 48.11 0 00-7.5 0" /></svg>
                </div>
                <h3>Trash & File Recovery</h3>
                <p>Deleted files are moved to a trash bin, allowing you to easily recover them in case of accidental deletion.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" /></svg>
                </div>
                <h3>Complete Audit Trail</h3>
                <p>All account activity, from logins to file access, is securely logged, giving you a transparent and verifiable record.</p>
              </div>

              <div className="FeatureCard">
                <div className="FeatureCard-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" /></svg>
                </div>
                <h3>Asynchronous Processing</h3>
                <p>File uploads and encryption are handled in the background, ensuring a fast and responsive user experience.</p>
              </div>
            </div>

            <section className="ProjectStatus">
              <h2>Current Project Status</h2>
              <div className="ProgressGrid">
                <div className="ProgressItem">
                  <div className="ProgressItem-label"><span>Web Interface</span><span>70%</span></div>
                  <div className="ProgressBar"><div className="ProgressBar-inner" style={{width: '70%'}}></div></div>
                </div>
                <div className="ProgressItem">
                  <div className="ProgressItem-label"><span>Backend System</span><span>90%</span></div>
                  <div className="ProgressBar"><div className="ProgressBar-inner" style={{width: '90%'}}></div></div>
                </div>
                <div className="ProgressItem">
                  <div className="ProgressItem-label"><span>Console Client (CLI)</span><span>95%</span></div>
                  <div className="ProgressBar"><div className="ProgressBar-inner" style={{width: '95%'}}></div></div>
                </div>
                <div className="ProgressItem">
                  <div className="ProgressItem-label"><span>Pending Tasks</span><span>40%</span></div>
                  <div className="ProgressBar"><div className="ProgressBar-inner" style={{width: '40%'}}></div></div>
                </div>
              </div>
              </section>

            <section className="DonationSection">
              <h2>Support the Future of Draxion</h2>
              <p className="Final-text" style={{maxWidth: '600px', margin: '0 auto 2rem auto'}}>
                We are a team of 4 developers building this project independently. Our goal is to have an official launch by the end of this year or early 2026. However, the project's progression and launch date heavily depend on the support we receive.
              </p>
              <p className="Final-text" style={{maxWidth: '600px', margin: '0 auto 2.5rem auto'}}>
                Your donation directly helps us cover server costs, invest in tools, and dedicate more time to development to reach our goal. If you believe in a more secure and private internet, please consider supporting us.
              </p>
              <button onClick={() => window.open('https://ko-fi.com/netheron', '_blank')} className="SponsorButton">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{width: '20px', height: '20px', marginRight: '10px'}}><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
                Support us on Ko-fi
              </button>
                                          <div style={{
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '2rem',
                marginTop: '2rem',
                backgroundColor: 'rgba(25, 25, 35, 0.5)',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}>
                <h4 style={{ marginTop: 0, textAlign: 'center', marginBottom: '2rem', fontSize: '1.2rem' }}>Our Donor Tiers</h4>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', gap: '1.5rem' }}>
                  {/* Pillar 1: Supporter */}
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '40px', height: '40px', color: '#c4b5fd', margin: '0 auto' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h5 style={{ margin: '0.75rem 0 0.5rem', color: '#c4b5fd' }}>Supporter</h5>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8, margin: 0, minHeight: '50px' }}>Get your name on the Supporters' Wall.</p>
                  </div>

                  {/* Pillar 2: Early Adopter */}
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '40px', height: '40px', color: '#a78bfa', margin: '0 auto' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 2.25c-5.52 0-10.34 3.94-11.35 9.25l-4.5 7.5 4.5-7.5a11.25 11.25 0 015.84-4.08" />
                    </svg>
                    <h5 style={{ margin: '0.75rem 0 0.5rem', color: '#a78bfa' }}>Early Adopter</h5>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8, margin: 0, minHeight: '50px' }}>Early beta access & a 50% launch discount.</p>
                  </div>

                  {/* Pillar 3: Founding Member */}
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '40px', height: '40px', color: '#8b5cf6', margin: '0 auto' }}>
                       <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.31h5.418a.562.562 0 01.321.988l-4.204 3.192a.563.563 0 00-.182.635l1.578 4.87a.562.562 0 01-.812.622l-4.204-3.192a.563.563 0 00-.676 0l-4.203 3.192a.562.562 0 01-.812-.622l1.578-4.87a.563.563 0 00-.182-.635L2.49 9.988a.562.562 0 01.321-.988h5.418a.563.563 0 00.475-.31L11.48 3.5z" />
                    </svg>
                    <h5 style={{ margin: '0.75rem 0 0.5rem', color: '#8b5cf6' }}>Founding Member</h5>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8, margin: 0, minHeight: '50px' }}>A lifetime 25% discount & inner circle access.</p>
                  </div>
                </div>
                <a href="https://ko-fi.com/netheron" target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginTop: '2rem', textAlign: 'center', fontWeight: 'bold', color: '#a78bfa' }}>
                  See Full Tiers & Benefits
                </a>
              </div>
            </section>
          </main>

          <footer className="DemoCard-footer">
            <div className="LaunchDate">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style={{width: '18px', height: '18px', opacity: '0.8'}}>
                <path d="M10.891 2.12a1.5 1.5 0 00-1.782 0l-4.5 2.25a1.5 1.5 0 00-1.109 1.415v6.43a1.5 1.5 0 00.758 1.303l4.5 2.625a1.5 1.5 0 001.5 0l4.5-2.625a1.5 1.5 0 00.758-1.303v-6.43a1.5 1.5 0 00-1.109-1.415l-4.5-2.25z" />
                <path d="M10.891 2.12a1.5 1.5 0 00-1.782 0l-4.5 2.25a1.5 1.5 0 00-1.109 1.415v6.43a1.5 1.5 0 00.758 1.303l4.5 2.625a1.5 1.5 0 001.5 0l4.5-2.625a1.5 1.5 0 00.758-1.303v-6.43a1.5 1.5 0 00-1.109-1.415l-4.5-2.25z" />
              </svg>
              <span>Target Launch: <strong>2026 (Beta)</strong></span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;