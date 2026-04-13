import {useEffect, useState} from "react";
import { Navigate} from "react-router-dom";
import Cookies from "js-cookie";

export default function Confirmation() {
    const [status, setStatus] = useState(null);
    useState('');
    const COOKIE_KEY = "shopping_cart"

    useEffect(() => {
        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);
        const sessionId = urlParams.get('session_id');

        fetch(`http://localhost:8080/checkout/session-status?sessionId=${sessionId}`)

            .then((res) => {
                if (!res.ok) {
                    throw new Error("Backend error");
                }
                return res.json();
            })
            .then((data) => {
                setStatus(data.status);
            })
            .catch((err) => {
                console.error("Confirmation error:", err);

            });
    }, []);

    if (status === 'open') {
        return (
            <Navigate to="/checkout"/>
        )
    }

    if (status === 'complete') {
        // clear the cookie
        Cookies.remove(COOKIE_KEY)
        return (
            <section className="text-center py-5">
                <h1 className="mb-3">Thank you for your purchase 🎉</h1>
                <p className="lead">
                    We really appreciate your business.
                    Come back anytime — you’re always welcome at emilink 💖
                </p>

                <div className="fireworks"></div>
            </section>
        )
    }
    return null;
}