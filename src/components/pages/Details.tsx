import {useEffect, useState} from "react";

import {useParams} from "react-router-dom";
import type {Product} from "../../types/Product.tsx";
import type {Cart,CartItem} from "../../types/Cart.tsx";
import {Link} from "react-router-dom";
import Cookies from "js-cookie";
export default function Details(){


    const {id} = useParams()
    const [product, setProduct] = useState<Product>();
    const [showMessage, setShowMessage] =

    useState(false)


    const COOKIE_KEY = "shopping_cart"

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('http://localhost:8080/product/' + id);
            const product = await res.json();
            setProduct(product);
        }
        fetchData();

    }, [])

    const handleAddToCart = () => {


        const raw = Cookies.get(COOKIE_KEY)
        const cart: Cart = raw ? JSON.parse(raw) : { items: [] }
        const existing = cart.items.find((item: CartItem) => item.id === product?.id)
        const quantity = 1

        const updatedItems = existing
            ? cart.items.map((item: CartItem) =>
                item.id === product?.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            )
            //: [...cart.items, { id: movie.id, price: movie.price, quantity }]
            : [...cart.items, { id: product?.id, quantity }]

        Cookies.set(COOKIE_KEY, JSON.stringify({ items: updatedItems }), { expires: 1 })

        setShowMessage(true)
    }


    return (
        <>
            {
                showMessage && (
                    <p className="text-success">
                        Item added to cart successfully
                    </p>
                )
            }

            {
                product && (
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <img
                                src={`/img/${product.imageFilename}`}
                                className="img-fluid rounded shadow"
                                alt={product.name}
                            />
                        </div>

                        <div className="col-md-6">
                            <h1>{product.name}</h1>
                            <p><strong>Color:</strong> {product.colorName}</p>
                            <p>{product.description}</p>
                            <p className="text-muted">
                                Created on: {new Date(product.createdDate).toLocaleDateString()}
                            </p>
                            <div className="d-flex gap-3 mt-4">
                            <button
                                className="btn text-white mt-3"
                                style={{ backgroundColor: "#ff69b4" }}
                                onClick={handleAddToCart}
                            >
                                <i className="bi bi-cart4 me-2"></i>
                                Add to cart
                            </button>
                            <Link
                                to="/"
                                className="btn btn-primary btn-lg w-15 mt-4 animate__animated animate__pulse animate__infinite"
                                style={{ backgroundColor: "blue" }}
                            >
                                Back to home
                            </Link>
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    )
}