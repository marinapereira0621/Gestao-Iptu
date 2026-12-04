
function Botao({ children, onClick, tipo = 'button' }) {
    return (
        <button
            type={tipo}
            className="botao"
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Botao
