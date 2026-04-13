import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import type { Cart } from "../../types/Cart";
import type { Product } from "../../types/Product";

export default function Cart() {
    const COOKIE_KEY = "shopping_cart";

    const raw = Cookies.get(COOKIE_KEY);
    const cart: Cart = raw ? JSON.parse(raw) : { items: [] };

    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch("http://localhost:8080/product/")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    const removeItem = (id: number) => {
        const updatedItems = cart.items.filter(item => item.id !== id);
        Cookies.set(COOKIE_KEY, JSON.stringify({ items: updatedItems }));
        window.location.reload();
    };

    if (cart.items.length === 0) {
        return <p>Your cart is empty.</p>;
    }

    return (
        <>
            <h1 className="mb-4">Your Cart</h1>

            <ul className="list-group mb-4">
                {cart.items.map(item => {
                    const product = products.find(p => p.id === item.id);

                    if (!product) return null;

                    return (
                        <li
                            key={item.id}
                            className="list-group-item d-flex justify-content-between align-items-center"
                        >
                            <div>
                                <strong>{product.name}</strong>
                                <div className="text-muted">
                                    Qty: {item.quantity}
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                                <strong>$ {product.price}</strong>

                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() => removeItem(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        </li>
                    );
                })}
            </ul>
            <div className="d-flex gap-3">
                <Link to="/checkout" className="btn btn-primary flex-fill">
                    Proceed to Checkout
                </Link>

                <Link to="/" className="btn btn-outline-secondary flex-fill">
                    Back to Home
                </Link>
            </div>
        </>
    );
}