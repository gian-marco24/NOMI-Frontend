import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App.tsx'
import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './infraestructure/context/AuthContext.tsx'
import { Provider } from 'react-redux'
import { store } from './infraestructure/store/store.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider>
        <Router>
          <App />
        </Router>
      </AuthProvider>
    </Provider>
  </StrictMode>,
)
