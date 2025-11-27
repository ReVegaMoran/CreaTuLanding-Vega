import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <header>
      <nav className="navbar">
        <h1>Mi Tienda React</h1>

        <ul>
          <li><a href="#">Tienda</a></li>
          <li><a href="#">Categoria</a></li>
          <li><a href="#">Carrito</a></li>
        </ul>

        <CartWidget />
      </nav>
    </header>
  );
}

export default NavBar;
