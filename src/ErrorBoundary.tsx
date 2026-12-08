import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State { error: Error | null }

/** Показывает ошибку на экране вместо пустой страницы. Текст ошибки можно скопировать и прислать разработчику. */
export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error(error, info.componentStack); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ padding: 24, color: '#d7dee7', fontFamily: 'system-ui, sans-serif', maxWidth: 800 }}>
        <h2 style={{ marginTop: 0 }}>Ошибка приложения</h2>
        <p>Скопируйте текст ниже и пришлите разработчику.</p>
        <pre style={{ whiteSpace: 'pre-wrap', background: '#10161d', border: '1px solid #263140', padding: 12, borderRadius: 6 }}>
          {String(this.state.error.stack || this.state.error.message)}
        </pre>
        <button onClick={() => location.reload()} style={{ padding: '6px 12px' }}>Перезагрузить</button>
      </div>
    );
  }
}
