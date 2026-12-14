function Header({ businessName, isOpen }) {
  return (
    <header className="header">
      <h1 className="header-title">{businessName}</h1>
      <p className={isOpen ? "status status-open" : "status status-closed"}>
        {isOpen ? "Abierto" : "Cerrado"}
      </p>
    </header>
  );
}

export default Header;
