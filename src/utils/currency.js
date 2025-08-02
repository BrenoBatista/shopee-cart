async function formatBRL(valor) {
    
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 2,
    }).format(valor)
}

export default formatBRL;