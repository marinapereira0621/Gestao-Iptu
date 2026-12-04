
import { useEffect, useState } from 'react'
import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom'

import { supabase } from './supabase'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Areas from './pages/Areas'
import Contribuintes from './pages/Contribuintes'

import RotaProtegida from './component/RotaProtegida'

import './App.css'

function App() {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSessao(data.session)
            setCarregando(false)
        })

        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((_evento, session) => {
            setSessao(session)
            setCarregando(false)
        })

        return () => subscription.unsubscribe()
    }, [])

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route element={
                    <RotaProtegida
                        sessao={sessao}
                        carregando={carregando}
                    />
                }>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/areas" element={<Areas />} />
                    <Route
                        path="/contribuintes"
                        element={<Contribuintes />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
