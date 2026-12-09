import { useCart } from '../context/CartContext'
import CartItem from './CartItem'

function Cart() {
  const { items } = useCart()

  return (
    <aside>
      <h2>Carrito</h2>
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
      {/* TODO: botón "Ir al checkout" */}
    </aside>
  )
}

export default Cart
