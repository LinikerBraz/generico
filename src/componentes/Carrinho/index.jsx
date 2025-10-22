import "./Carrinho.css";

export function Carrinho({ cart, removeFromCart, updateQuantity, visivel }) {
if (!visivel || cart.length === 0) return null;

const total = cart.reduce((acc, item) => {
const precoNum =
    typeof item.preco === "string"
    ? parseFloat(item.preco.replace(",", "."))
    : item.preco;
return acc + precoNum * item.quantidade;
}, 0);

const handleDecrease = (item) => {
if (item.quantidade > 1) {
    updateQuantity(item, item.quantidade - 1);
} else {
    removeFromCart(item);
}
};

const handleIncrease = (item) => {
updateQuantity(item, item.quantidade + 1);
};

return (
<div
    className="modal fade show"
    style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    tabIndex="-1"
>
    <div className="modal-dialog modal-lg modal-dialog-centered">
    <div className="modal-content">
        <div className="modal-header">
        <h5 className="modal-title">Carrinho</h5>
        <button
            type="button"
            className="btn-close"
            onClick={() => removeFromCart(null)}
            aria-label="Fechar"
        ></button>
        </div>

        <div className="modal-body">
        {cart.map((item, index) => {
            const precoNum =
            typeof item.preco === "string"
                ? parseFloat(item.preco.replace(",", "."))
                : item.preco;
            const subtotal = precoNum * item.quantidade;

            return (
            <div key={index} className="cart-item mb-3 border-bottom pb-2">
                <h6>{item.titulo}</h6>
                <p>
                R$ {precoNum.toFixed(2)} x {item.quantidade} ={" "}
                <strong>R$ {subtotal.toFixed(2)}</strong>
                </p>

                <div className="quantity-controls mb-2 d-flex gap-2 align-items-center">
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => handleDecrease(item)}
                >
                    -
                </button>
                <span>{item.quantidade}</span>
                <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => handleIncrease(item)}
                >
                    +
                </button>
                </div>

                <button
                className="btn btn-sm btn-danger"
                onClick={() => removeFromCart(item)}
                >
                Remover
                </button>
            </div>
            );
        })}

        <p className="fw-bold text-end">Total: R$ {total.toFixed(2)}</p>
        </div>

        <div className="modal-footer">
        <button className="btn btn-dark w-100">Finalizar Pedido</button>
        </div>
    </div>
    </div>
</div>
);
}