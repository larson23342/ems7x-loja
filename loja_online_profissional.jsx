// ================= BACKEND (Node.js + Express) =================

// server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let users = [];
let orders = [];

// Register
app.post("/register", (req, res) => {
  const { email, password } = req.body;
  users.push({ email, password });
  res.json({ message: "Usuário criado" });
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) return res.json({ message: "Login OK" });
  res.status(401).json({ message: "Erro" });
});

// Criar pedido
app.post("/order", (req, res) => {
  const order = req.body;
  orders.push(order);
  res.json({ message: "Pedido criado" });
});

// Listar pedidos (admin)
app.get("/orders", (req, res) => {
  res.json(orders);
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));


// ================= FRONTEND (React Loja EMS7x) =================

import React, { useState } from "react";

export default function Loja() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const checkout = () => {
    fetch("http://localhost:3000/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart })
    });
    alert("Pedido enviado! Pague via M-Pesa: 843764719");
  };

  return (
    <div>
      <h1>EMS7x</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
        {Array.from({ length: 50 }, (_, i) => (
          <div key={i} style={{ border: "1px solid #ccc", padding: 10 }}>
            <img src="https://source.unsplash.com/300x300/?streetwear" />
            <h3>Produto {i + 1}</h3>
            <p>{1500 + i * 20} MZN</p>
            <button onClick={() => addToCart(i)}>Adicionar</button>
          </div>
        ))}
      </div>

      <button onClick={checkout}>Finalizar Compra</button>
    </div>
  );
}


// ================= ADMIN (Simples) =================

export function Admin() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const res = await fetch("http://localhost:3000/orders");
    const data = await res.json();
    setOrders(data);
  };

  return (
    <div>
      <h2>Painel Admin</h2>
      <button onClick={loadOrders}>Ver Pedidos</button>
      {orders.map((o, i) => (
        <div key={i}>Pedido #{i + 1}</div>
      ))}
    </div>
  );
}
