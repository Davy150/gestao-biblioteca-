import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { VisaoGeral } from './pages/VisaoGeral';

function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Sidebar />
      <div style={{ flex: 1, marginLeft: '250px' }}>
        <Header paginaAtual="Visão geral" />
        <main style={{ padding: '32px' }}>
          <VisaoGeral />
        </main>
      </div>
    </div>
  );
}

export default App;