function CartWidget() {
  const itemsInCart = 1;

  return (
    <button className="cart-button">
      🛒
      <span className="cart-badge">{itemsInCart}</span>
    </button>
  );
}

export default CartWidget;
