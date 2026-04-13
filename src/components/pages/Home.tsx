import {useEffect, useState} from "react";
import type {Product} from "../../types/Product.tsx";
import {Link} from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);

    const [filter, setFilter] = useState<string>("all");


    const filteredProducts = products.filter(p =>
        filter === "all" ? true : p.category === filter
    );

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch("http://localhost:8080/product/");
            const products = await res.json();
            setProducts(products);
        }
        fetchData();

    }, [])
    return (
        <>
            <h1 className="mb-4">Home</h1>

            <div className="mb-4">
                <select
                    className="form-select w-auto"
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="polish">Polish</option>
                    <option value="press-on">Press On Nail</option>
                </select>
            </div>

            <div className="row g-3">
                {filteredProducts.map(product => (
                    <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                        <div className="card h-100 shadow-sm">
                            <img
                                src={`/img/${product.imageFilename}`}
                                className="card-img-top"
                                style={{height: "180px", objectFit: "cover"}}
                                alt={product.name}
                            />
                            <div className="card-body p-2 text-center">
                                <h5>{product.name}</h5>
                                <p className="text-muted">$ {product.price}</p>
                                <Link
                                    to={`/details/${product.id}`}
                                    className="btn btn-outline-dark btn-sm"
                                >
                                    View details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}