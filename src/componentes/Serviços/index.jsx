// Serviços.jsx
import React from "react";
import { produtos } from "../../dados/produtos";
import "./Serviços.css"; // CSS para animação das imagens

export function Serviços({ addToCart }) {
return (
<section>
    {produtos.map((item, index) => (
    <div
        key={index}
        className={`py-5 ${index % 2 === 0 ? "bg-light" : "bg-white"}`}
    >
        <div className="container">
        <div className={`row align-items-center ${index % 2 === 1 ? "flex-lg-row-reverse" : ""}`}>
            <div className="col-lg-6 mb-4 mb-lg-0">
            <img src={item.imagem} alt={item.titulo} className="img-fluid rounded shadow hover-zoom" />
            </div>
            <div className="col-lg-6 text-lg-start text-center">
            <h3 className="mb-3">{item.titulo}</h3>
            <p className="text-muted mb-4">{item.descricao}</p>
            <button className="btn btn-dark" onClick={() => addToCart(item)}>Adicionar ao carrinho</button>
            </div>
        </div>
        </div>
    </div>
    ))}

    <div className="text-center mt-5">
    <button
        className="btn btn-dark btn-lg px-5"
        data-bs-toggle="modal"
        data-bs-target="#menuModal"
    >
        Confira mais no cardápio
    </button>
    </div>
</section>
);
}
