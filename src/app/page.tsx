export default function Home() {
  return (
    <div>
      <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Welcome to YouTube Analyzer</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px' }}>
        Track hot trends, manage your favorite creators, and get AI-powered insights into why videos go viral.
      </p>

      <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
        <a href="/hot-issues" className="card" style={{ textDecoration: 'none', color: 'inherit', maxWidth: '300px' }}>
          <h2>🔥 Hot Issues</h2>
          <p style={{ color: '#888', marginTop: '10px' }}>Discover what's trending in South Korea, US, and more.</p>
        </a>
        <a href="/analyze" className="card" style={{ textDecoration: 'none', color: 'inherit', maxWidth: '300px' }}>
          <h2>📊 AI Analysis</h2>
          <p style={{ color: '#888', marginTop: '10px' }}>Use Gemini 2.5-flash to understand video performance.</p>
        </a>
      </div>
    </div>
  );
}
