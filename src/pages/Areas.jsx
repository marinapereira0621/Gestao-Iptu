
import { useEffect, useState } from 'react'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'
import { Map } from 'lucide-react'

function Areas() {
    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [valorM2, setValorM2] = useState('')
    const [areas, setAreas] = useState([])
    const [mensagem, setMensagem] = useState('')

    useEffect(() => {
        buscarAreas()
    }, [])

    async function buscarAreas() {
        const { data, error } = await supabase
            .from('areas')
            .select('*')
            .order('nome')

        if (error) {
            setMensagem('Erro ao carregar as áreas.')
        } else {
            setAreas(data || [])
        }
    }

    async function salvarArea(e) {
        e.preventDefault()
        setMensagem('')

        if (!nome || !valorM2 || Number(valorM2) <= 0) {
            setMensagem('Preencha o nome e um valor por m² válido.')
            return
        }

        const { error } = await supabase
            .from('areas')
            .insert([{
                nome,
                descricao,
                valor_m2: Number(valorM2)
            }])

        if (error) {
            setMensagem('Erro ao cadastrar área: ' + error.message)
        } else {
            setNome('')
            setDescricao('')
            setValorM2('')
            setMensagem('Área cadastrada com sucesso!')
            buscarAreas()
        }
    }

    async function excluirArea(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir esta área?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('areas')
            .delete()
            .eq('id', id)

        if (error) {
            setMensagem('Não foi possível excluir. Verifique se há contribuintes vinculados.')
        } else {
            setMensagem('Área excluída com sucesso!')
            buscarAreas()
        }
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <h1>Áreas de contribuição</h1>
                    <p>Cadastre e consulte as áreas do município</p>
                </div>
            </div>

            <form className="painel-formulario" onSubmit={salvarArea}>
                <h2><Map size={20} /> Nova área</h2>

                <CampoTexto
                    label="Nome da área"
                    value={nome}
                    onChange={e => setNome(e.target.value)}
                    placeholder="Ex.: Centro"
                />

                <CampoTexto
                    label="Descrição"
                    value={descricao}
                    onChange={e => setDescricao(e.target.value)}
                    placeholder="Descrição da região"
                />

                <CampoTexto
                    label="Valor por metro quadrado (R$)"
                    tipo="number"
                    value={valorM2}
                    onChange={e => setValorM2(e.target.value)}
                    placeholder="Ex.: 12.50"
                />

                <Botao tipo="submit">Cadastrar área</Botao>

                {mensagem && <p className="mensagem">{mensagem}</p>}
            </form>

            <div className="painel-tabela">
                <h2>Áreas cadastradas</h2>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Descrição</th>
                                <th>Valor por m²</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {areas.map(area => (
                                <tr key={area.id}>
                                    <td>{area.nome}</td>
                                    <td>{area.descricao || '-'}</td>
                                    <td>
                                        {Number(area.valor_m2).toLocaleString(
                                            'pt-BR',
                                            { style: 'currency', currency: 'BRL' }
                                        )}
                                    </td>
                                    <td>
                                        <button
                                            className="botao-excluir"
                                            onClick={() => excluirArea(area.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {areas.length === 0 && (
                                <tr>
                                    <td colSpan="4">Nenhuma área cadastrada.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Areas
