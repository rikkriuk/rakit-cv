import { Routes, Route } from 'react-router-dom'
import LoginPage from './screens/login/page'

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  )
}

export default App;