import { useState } from "react";
import './App.css'
import Header from './assets/component/Header.jsx'
import Indexscreen from './assets/component/index.jsx'
import Footer from './assets/component/footer.jsx'
import Loginscreen from './assets/component/login.jsx'
import Dashboardscreen from './assets/component/dashboard.jsx'
function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLogin,setisLogin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  return (
    <>
     
      <Header />
{!showLogin ? (
        <Indexscreen setShowLogin={setShowLogin} />
      ) : !isLogin ? (
  <Loginscreen
    setisLogin={setisLogin}
    setCurrentUser={setCurrentUser}
  />
) : (
  <Dashboardscreen currentUser={currentUser} />
)}

      




      
<Footer />
     
    </>
  )
}

export default App
