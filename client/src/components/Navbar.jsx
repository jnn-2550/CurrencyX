 function Navbar(){
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">₵</span>
        <span>CurrencyX</span>
      </div>
      <div className="nav-links">
         <a href="#home">Home</a>
         <a href="#converter">Converter</a>
         <a href="#history">History</a>
      </div>
      <button className="nav-button">Get Started</button>
    </nav>
  );
 }

 export default Navbar;