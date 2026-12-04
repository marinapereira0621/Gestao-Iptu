
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { Building2 } from 'lucide-react'

function Login() {
    const navegar = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [mensagem, setMensagem] = useState('')

    async function entrar(e) {
        e.preventDefault()
        setMensagem('')

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password: senha
        })

        if (error) {
            setMensagem('E-mail ou senha incorretos!')
        } else {
            navegar('/dashboard')
        }
    }

    return (
        <div className="pagina-login">
            <form className="cartao-login" onSubmit={entrar}>
                <div className="icone-login">
                    <Building2 size={38} />
                </div>

                <h1>Prefeitura Municipal</h1>
                <p>Sistema de Gestão de IPTU</p>

                <CampoTexto
                    label="E-mail"
                    tipo="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail"
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={e => setSenha(e.target.value)}
                    placeholder="Digite sua senha"
                />

                {mensagem && (
                    <p className="mensagem-erro">{mensagem}</p>
                )}

                <Botao tipo="submit">Entrar no sistema</Botao>
            </form>
        </div>
    )
}

export default Login
