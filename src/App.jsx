
import './App.css'

function App() {

  return (
    <>
      {/* fragments--means it will not render any extra element in the DOM, fragments let you group a list of children without adding extra nodes to the DOM.why it is used?--because in react you can only return one element from a component, so if you want to return multiple elements you can wrap them in a fragment. */}
       <section style={{textAlign: "center"}}>
        <header style={{display: "flex", justifyContent: "space-between"}}>
        <img src="https://zerodha.com/static/images/logo.svg" alt="logo"  height={30} width={100}/>
        <nav style={{display: "flex", gap: "20px", alignItems: "center"}}>
        <a href="">Signup</a>
        <a href="">About</a>
        <a href="">Products</a>
        <a href="">Pricing</a>
        <a href="">Support</a>
        </nav>
        </header>

        <img src="https://zerodha.com/static/images/landing.svg" alt="phone"/>
        <h2>Investing for everyone</h2>
        <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button id="button">Sign up for free</button>
       </section>
  </>
       
  )
}
//https://flexboxlabs.netlify.app/
export default App
