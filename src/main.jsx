import { createRoot } from 'react-dom/client'
import './assets/scss/main.scss'
import App from './App.jsx'
import { store } from './store/index.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <App />
    </Provider>
)
