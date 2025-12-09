export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application (15.x Canary) (Npm)</h1>
      <p>This is a test application for verifying the React2Shell vulnerability using Next.js 15.x canary/pre-release versions.</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Package Versions:</h3>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
{JSON.stringify({
  next: process.env.npm_package_dependencies_next || 'unknown',
  react: process.env.npm_package_dependencies_react || 'unknown',
  'react-dom': process.env.npm_package_dependencies_react_dom || 'unknown',
}, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', background: '#fffbea', padding: '1rem', borderRadius: '4px', border: '1px solid #f59e0b' }}>
        <h3 style={{ color: '#f59e0b', marginBottom: '0.5rem' }}>Canary Release Notice</h3>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          This project uses Next.js 15.x canary (pre-release) versions. Canary releases contain
          the latest features and fixes but may not be stable. This configuration tests edge cases
          where users are on bleeding-edge canary releases.
        </p>
      </div>
    </main>
  )
}
