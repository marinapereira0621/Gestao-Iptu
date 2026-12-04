
function CampoTexto({
    label,
    tipo = 'text',
    value,
    onChange,
    placeholder
}) {
    return (
        <div className="campo-texto">
            <label>{label}</label>

            <input
                type={tipo}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
            />
        </div>
    )
}

export default CampoTexto
