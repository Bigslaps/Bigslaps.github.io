import { createRoot } from 'react-dom/client'
import '@fontsource-variable/source-sans-3'
import '@fontsource-variable/source-serif-4'
import 'lenis/dist/lenis.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <App />,
)
