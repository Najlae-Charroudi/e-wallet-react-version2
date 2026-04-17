
import { useState } from "react";
import { finduserbymail } from "../database";
export default function Loginscreen({ setisLogin, setCurrentUser }) {
  const [email,setemail] = useState("");
  const [pass,setpass] = useState("");
  const handlogin = () => {
  const user = finduserbymail(email, pass);

  if (user) {
    setCurrentUser(user);
    setisLogin(true);
  } else {
    alert("Erreur");
  }
};

  return (
    <main>
      <section className="hero">

        <div className="hero-content">
          <h1>Connexion</h1>

          <p>
            Accédez à votre E-Wallet en toute sécurité.
          </p>

          <form className="login-form">

            <div className="input-group">
              <input type="email" placeholder="Adresse e-mail"  value={email} onChange={(e)=>{
                setemail(e.target.value)
              }}/>
            </div>

            <div className="input-group">
              <input type="password" placeholder="Mot de passe" value={pass} onChange={(e)=>{
                setpass(e.target.value)
              }}/>
            </div>

            <button type="button" className="btn btn-primary" onClick={handlogin}>
              
              Se connecter
            </button>

          </form>
        </div>

        <div className="hero-image">
          <img src="../src/assets/e-Wallet6.gif"  alt="Connexion" />
        </div>

      </section>
    </main>
  )
}