import Sidebar from './Sidebar'

export default function AppLayout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{
        marginLeft: 240,
        flex: 1,
        minHeight: '100vh',
        padding: '32px',
        background: 'var(--bg-void)',
      }}>
        {children}
      </main>
    </div>
  )
}
