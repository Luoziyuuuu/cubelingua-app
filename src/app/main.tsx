import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles.css';

declare global {
  interface Window {
    __CUBELINGUA_MOUNTED__?: boolean;
  }
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : String(error),
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            background: '#090d16',
            color: '#f1f5f9',
            padding: 24,
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0, color: '#fb7185' }}>畫面載入發生暫時性錯誤</h2>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem', maxWidth: 420 }}>
            {this.state.message || '可能是版本更新快取未同步，請重新整理或清除暫存設定後再試。'}
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="tab-btn active"
              onClick={() => window.location.replace('/?t=' + Date.now())}
            >
              重新整理
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                try {
                  localStorage.removeItem('cubelingua_game_progress_v1');
                } catch {
                  // ignore
                }
                window.location.replace('/?t=' + Date.now());
              }}
            >
              重設本機造型並刷新
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);

window.__CUBELINGUA_MOUNTED__ = true;

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
