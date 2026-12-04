
import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'

function PaginaLayout({ children }) {
    return (
        <div className="estrutura">
            <Cabecalho />

            <div className="conteudo-principal">
                <MenuLateral />

                <main className="conteudo">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default PaginaLayout
