
import { NavLink, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Map,
    Users,
    LogOut
} from 'lucide-react'
import { supabase } from '../supabase'

function MenuLateral() {
    const navegar = useNavigate()

    async function sair() {
        await supabase.auth.signOut()
        navegar('/')
    }

    return (
        <aside className="menu-lateral">
            <div className="menu-titulo">
                <span>MENU PRINCIPAL</span>
            </div>

            <NavLink to="/dashboard">
                <LayoutDashboard size={19} />
                Dashboard
            </NavLink>

            <NavLink to="/areas">
                <Map size={19} />
                Áreas de contribuição
            </NavLink>

            <NavLink to="/contribuintes">
                <Users size={19} />
                Contribuintes
            </NavLink>

            <button className="botao-sair" onClick={sair}>
                <LogOut size={19} />
                Sair do sistema
            </button>
        </aside>
    )
}

export default MenuLateral
