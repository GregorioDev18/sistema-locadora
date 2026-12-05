function MainLayout({ children }) {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="bg-dark text-white p-3">
        <div className="container">
          <h1 className="h4 mb-0">Sistema de Locadora</h1>
        </div>
      </header>

      <main className="container flex-grow-1 py-4">
        {children}
      </main>

      <footer className="bg-light text-center text-muted p-3">
        <small>Sistema de Locadora - Projeto Acadêmico</small>
      </footer>
    </div>
  )
}

export default MainLayout