import { useLocalStorage } from "./useLocalStorage.js";
import { orders as initialOrders } from "../data/orders.js";

const getLocalDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

export const useOrders = () => {
    const [orders, setOrders] = useLocalStorage("orders", initialOrders);

    const addOrder = (newOrder) => {
        let createdOrder = null;

        setOrders((prevOrders) => {
            const nextId =
                prevOrders.length > 0
                    ? Math.max(...prevOrders.map((order) => order.id)) + 1
                    : 1;

            createdOrder = {
                ...newOrder,
                id: nextId,
                fecha: getLocalDateString(),
            };

            return [...prevOrders, createdOrder];
        });

        return createdOrder;
    };

    const getOrdersByUser = (userId) => {
        return orders.filter((order) => order.user?.id === userId);
    };

    return { orders, addOrder, getOrdersByUser };
};