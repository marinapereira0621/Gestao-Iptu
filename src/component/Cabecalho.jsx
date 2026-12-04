
import { Building2, Bell } from 'lucide-react'

function Cabecalho() {
    return (
        <header className="cabecalho">
            <div className="logo-prefeitura">
                <Building2 size={28} />
                <div>
                    <h2>Prefeitura Municipal</h2>
                    <span>Sistema de Gestão de IPTU</span>
                </div>
            </div>

            <div className="usuario">
                <Bell size={21} />
                <span>Administrador</span>
            </div>
        </header>
    )
}

export default Cabecalho
