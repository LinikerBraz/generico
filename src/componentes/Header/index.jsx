import React, { useState, useEffect } from 'react';

export function HeroSection() {
const [status, setStatus] = useState('Aberto');

useEffect(() => {
const now = new Date();
const hour = now.getHours();

// Horário de funcionamento: 7h às 22h
if (hour >= 7 && hour < 17) {
    setStatus('Aberto');
} else {
    setStatus('Fechado');
}
}, []);

return (
<section className="hero-section">
    <div className="hero-overlay">
    <div className="container h-100">
        <div className="row h-100 align-items-center justify-content-center">
        <div className="col-lg-8 text-center text-white">
            <div className="status-badge mb-4">
            <i
                className={`bi bi-circle-fill status-icon ${
                status === 'Aberto' ? 'text-success' : 'text-danger'
                }`}
            ></i>
            <span id="statusText">{status}</span>
            </div>
            <h1 className="display-3 fw-bold mb-4">
            Bem-vindo a Nome da Empresa
            </h1>
            <p className="lead">Slogan da Empresa</p>
        </div>
        </div>
    </div>
    </div>
</section>
);
}
