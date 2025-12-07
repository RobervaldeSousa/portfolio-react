
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import { Header } from './components/Header'
import GitHubUser from './components/GitHubUser'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  

  return (
    <>
    <main className=''>
      <BrowserRouter>
        <Header />        
        <GitHubUser username="RobervaldeSousa" /> 
        <Skills />
        <Projects />
        <Contact />
      </BrowserRouter>
    </main>
    <Footer />
    </>
  )
}

export default App
