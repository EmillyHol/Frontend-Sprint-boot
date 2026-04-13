import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import './index.css'
import Home from './components/pages/Home'
import Details from './components/pages/Details'
import Cart from './components/pages/Cart'
import Checkout from './components/pages/Checkout'
import Confirmation from './components/pages/Confirmation'
import Layout from "./components/pages/Layout.tsx";

import Cookies from 'js-cookie'



import { BrowserRouter, Routes, Route } from "react-router-dom"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
          <Routes>
              <Route element={<Layout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/details/:id" element={<Details />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/confirmation" element={<Confirmation />} />
              </Route>
          </Routes>
      </BrowserRouter>
  </StrictMode>
)
