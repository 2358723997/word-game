import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import styled, { createGlobalStyle } from 'styled-components'
import HomePage from './components/pages/HomePage'
import LearningPage from './components/pages/LearningPage'
import GamePage from './components/pages/GamePage'
import ProfilePage from './components/pages/ProfilePage'
import Navigation from './components/ui/Navigation'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Comic Sans MS', 'Marker Felt', 'Arial Rounded MT Bold', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
    overflow-x: hidden;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
`

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const MainContent = styled.main`
  flex: 1;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 768px) {
    padding: 10px;
  }
`

function App() {
  return (
    <>
      <GlobalStyle />
      <Router>
        <AppContainer>
          <MainContent>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/learn" element={<LearningPage />} />
              <Route path="/game/:gameType" element={<GamePage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </MainContent>
          <Navigation />
        </AppContainer>
      </Router>
    </>
  )
}

export default App