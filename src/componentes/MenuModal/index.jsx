import { produtos } from "../../dados/produtos";

export function MenuModal({ addToCart }) {
return (
<div className="modal fade" id="menuModal" tabIndex="-1" aria-labelledby="menuModalLabel" aria-hidden="true">
    <div className="modal-dialog modal-lg modal-dialog-scrollable">
    <div className="modal-content">
        <div className="modal-header">
        <h5 className="modal-title" id="menuModalLabel">Nosso Cardápio</h5>
        <button className="btn-close" data-bs-dismiss="modal" aria-label="Fechar" type="button"></button>
        </div>
        <div className="modal-body">
        <div className="menuContent">
            {produtos.map((produto, index) => (
            <div key={index} className="menu-item mb-4">
                <div className="row align-items-center">
                <div className="col-md-3">
                    <img src={produto.imagem} alt={produto.titulo} className="img-fluid rounded" />
                </div>
                <div className="col-md-7">
                    <h5 className="mb-2">{produto.titulo}</h5>
                    <p className="text-muted mb-0">{produto.descricao}</p>
                </div>
                <div className="col-md-2 text-end">
                    <span className="price">R$ {produto.preco}</span>
                </div>
                </div>

                <div className="mt-2 d-flex gap-2">
                <button
                    className="btn btn-sm btn-dark"
                    onClick={() => addToCart({ ...produto, quantidade: 1 })}
                >
                    Adicionar ao carrinho
                </button>

                <button
                    className="btn btn-sm btn-outline-secondary"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#produto${index}`}
                    aria-expanded="false"
                    aria-controls={`produto${index}`}
                >
                    Ver ingredientes
                </button>
                </div>

                <div className="collapse mt-3" id={`produto${index}`}>
                <div className="ingredients-box">
                    <strong>Ingredientes:</strong>
                    <ul className="mb-0 mt-2">
                    {produto.ingredientes.map((ing, i) => (
                        <li key={i}>{ing}</li>
                    ))}
                    </ul>
                </div>
                </div>
            </div>
            ))}
        </div>
        </div>
    </div>
    </div>
</div>
);
}