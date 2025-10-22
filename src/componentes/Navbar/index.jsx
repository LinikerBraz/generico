
export function Navbar({ abrirCarrinho }) {
return (
<nav className='navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm'>
    <div className='container'>
    <button className='navbar-toggler' type='button' data-bs-toggle='collapse' data-bs-target='#navbarNav'>
        <span className='navbar-toggler-icon'></span>
    </button>

    <a className='navbar-brand mx-auto' href='#'>
        <h2 className='logo-text mb-0'>Nome da Empresa</h2>
    </a>

    <div className='collapse navbar-collapse' id='navbarNav'>
        <ul className='navbar-nav ms-auto'>
        <li className='nav-item'>
            <a className='nav-link' href="#sobre">Sobre</a>
        </li>
        <li className='nav-item'>
            <a className='nav-link' href="#servicos">Serviços</a>
        </li>
        <li className='nav-item'>
            <a className='nav-link' href="#contatos">Contatos</a>
        </li>
        <li className='nav-item'>
            <button className='btn btn-outline-dark ms-3' onClick={abrirCarrinho}>
            Ver Carrinho
            </button>
        </li>
        </ul>
    </div>
    </div>
</nav>
);
}