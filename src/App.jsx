import React from 'react'
import Navbar from './Ui/Navbar'
import MobileMenu from './Ui/MobileMenu';
import LoadingScreenAnimation from './Ui/LoadingScreenAnimation';
import Home from './sections/Home';
import contact from './sections/Contact';
function App() {

  const [isLoading, setIsLoading] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  return (
    <>
    {!isLoading && <LoadingScreenAnimation onComplete={() => setIsLoading(true)} />}

      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>

      <MobileMenu isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}/>
      <Home />
    </>
  )
}

export default App
