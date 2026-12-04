

import { Navigate, Outlet } from 'react-router-dom'

function RotaProtegida({ sessao, carregando }) {
    if (carregando) {
        return <p>Carregando...</p>
    }

    return sessao
        ? <Outlet />
        : <Navigate to="/" replace />
}

export default RotaProtegida
