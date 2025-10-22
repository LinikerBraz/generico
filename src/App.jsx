import React, { useState } from 'react';
import { Navbar } from './componentes/Navbar';
import { HeroSection } from './componentes/Header';
import { Sobre } from './componentes/Sobre';
import { Serviços } from './componentes/Serviços';
import { Contato } from './componentes/Contato';
import { Footer } from './componentes/Footer';
import { MenuModal } from './componentes/MenuModal';
import { Carrinho } from './componentes/Carrinho';

function App() {
  const [cart, setCart] = useState([]);
  const [carrinhoVisivel, setCarrinhoVisivel] = useState(false);

  const addToCart = (produto) => {
    const precoNum = typeof produto.preco === 'string'
      ? parseFloat(produto.preco.replace(/\./g, '').replace(',', '.'))
      : produto.preco;

    const produtoFormatado = { ...produto, preco: precoNum };

    const existing = cart.find(item => item.titulo === produto.titulo);

    if (existing) {
      setCart(cart.map(item =>
        item.titulo === produto.titulo
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...produtoFormatado, quantidade: 1 }]);
    }


  };

  const removeFromCart = (produto) => {
    if (produto) {
      setCart(cart.filter(item => item.titulo !== produto.titulo));
    } else {
      setCarrinhoVisivel(false); // fecha carrinho
    }
  };

  const updateQuantity = (produto, quantidade) => {
    setCart(cart.map(item =>
      item.titulo === produto.titulo
        ? { ...item, quantidade }
        : item
    ));
  };

  return (
    <>
      <Navbar abrirCarrinho={() => setCarrinhoVisivel(true)} />
      <HeroSection />
      <Sobre />
      <Serviços addToCart={addToCart} />
      <Contato />
      <Footer />
      <MenuModal addToCart={addToCart} />
      <Carrinho
        cart={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        visivel={carrinhoVisivel}
        fecharCarrinho={() => setCarrinhoVisivel(false)}
      />
    </>
  );
}

export default App;