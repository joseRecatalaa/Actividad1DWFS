function OrderList({ orders }) {
  // TODO: mostrar los últimos 5 pedidos
  return (
    <ul>
      {orders.map((order) => (
        <li key={order.id}>{order.id}</li>
      ))}
    </ul>
  )
}

export default OrderList
