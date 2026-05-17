import { Routes, Route } from 'react-router-dom'
import LoginPage from './screens/login/page'
import OnBoardingPage from './screens/onboarding/page';

const App = () => {
  return (
    <Routes>
      <Route 
        path="/login" 
        element={<LoginPage />} 
      />

      <Route 
        path="/onboarding" 
        element={<OnBoardingPage />} 
      />
    </Routes>
  )
}

export default App;