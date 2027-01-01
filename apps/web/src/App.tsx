import { useEffect, useState } from 'react';
import { pipelineStages } from './lib/stages';

type ApiState = 'checking' | 'online' | 'offline';

export function App() {
  const [apiState, setApiState] = useState<ApiState>('checking');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((response) => {
        if (!cancelled) setApiState(response.ok ? 'online' : 'offline');
      })
      .catch(() => {
        if (!cancelled) setApiState('offline');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="page">
      <h1>VagaRadar</h1>
      <p className="hint">
        Kanban de candidaturas, prazos de testes e entrevistas e
        estatísticas de retorno para quem está procurando emprego.
      </p>

      <section className="card">
        <h2>Status da API</h2>
        <p>
          {apiState === 'checking' && 'Verificando…'}
          {apiState === 'online' && (
            <strong data-state="online">Online</strong>
          )}
          {apiState === 'offline' && (
            <strong data-state="offline">
              Offline — suba a API com <code>npm run dev:api</code>
            </strong>
          )}
        </p>
      </section>

      <section className="card">
        <h2>Funil de candidaturas</h2>
        <ol className="pipeline">
          {pipelineStages.map((stage) => (
            <li key={stage.id}>{stage.name}</li>
          ))}
        </ol>
        <p className="hint">
          O kanban com as candidaturas, a detecção de duplicidade e os
          prazos com alerta são as próximas etapas — veja o roadmap.
        </p>
      </section>
    </main>
  );
}
