export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '48px', color: '#142b4c' }}>404</h1>
      <p style={{ color: '#627792', fontSize: '18px', marginTop: '10px' }}>Page Not Found</p>
      <a href="/" style={{ color: '#2467e8', fontWeight: 'bold', marginTop: '20px', display: 'inline-block' }}>
        Return Home ↗
      </a>
    </div>
  );
}
