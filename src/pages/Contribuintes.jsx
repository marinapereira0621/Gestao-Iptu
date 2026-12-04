
import { useEffect, useState } from 'react'
import PaginaLayout from '../component/PaginaLayout'
import CampoTexto from '../component/CampoTexto'
import Botao from '../component/Botao'
import { supabase } from '../supabase'
import { Users } from 'lucide-react'

function Contribuintes() {
    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [endereco, setEndereco] = useState('')
    const [areaId, setAreaId] = useState('')
    const [metragem, setMetragem] = useState('')

    const [areas, setAreas] = useState([])
    const [contribuintes, setContribuintes] = useState([])
    const [mensagem, setMensagem] = useState('')

    useEffect(() => {
        buscarDados()
    }, [])

    async function buscarDados() {
        const { data: listaAreas } = await supabase
            .from('areas')
            .select('*')
            .order('nome')

        const { data: listaContribuintes } = await supabase
            .from('contribuintes')
            .select('*, areas(nome)')
            .order('nome')

        setAreas(listaAreas || [])
        setContribuintes(listaContribuintes || [])
    }

    async function salvarContribuinte(e) {
        e.preventDefault()
        setMensagem('')

        if (
            !nome || !cpf || !endereco ||
            !areaId || !metragem || Number(metragem) <= 0
        ) {
            setMensagem('Preencha todos os campos obrigatórios.')
            return
        }

        const areaSelecionada = areas.find(
            area => String(area.id) === String(areaId)
        )

        if (!areaSelecionada) {
            setMensagem('Selecione uma área válida.')
            return
        }

        const valorIPTU = Number(metragem) * Number(areaSelecionada.valor_m2)

        const { error } = await supabase
            .from('contribuintes')
            .insert([{
                nome,
                cpf,
                email,
                telefone,
                endereco,
                area_id: Number(areaId),
                metragem: Number(metragem),
                valor_iptu: valorIPTU
            }])

        if (error) {
            setMensagem('Erro ao cadastrar: ' + error.message)
        } else {
            setNome('')
            setCpf('')
            setEmail('')
            setTelefone('')
            setEndereco('')
            setAreaId('')
            setMetragem('')
            setMensagem('Contribuinte cadastrado com sucesso!')
            buscarDados()
        }
    }

    async function excluirContribuinte(id) {
        const confirmar = window.confirm(
            'Deseja realmente excluir este contribuinte?'
        )

        if (!confirmar) return

        const { error } = await supabase
            .from('contribuintes')
            .delete()
            .eq('id', id)

        if (error) {
            setMensagem('Erro ao excluir contribuinte.')
        } else {
            setMensagem('Contribuinte excluído com sucesso!')
            buscarDados()
        }
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <h1>Contribuintes</h1>
                    <p>Gerencie os cadastros de contribuintes do IPTU</p>
                </div>
            </div>

            <form className="painel-formulario" onSubmit={salvarContribuinte}>
                <h2><Users size={20} /> Novo contribuinte</h2>

                <div className="grade-formulario">
                    <CampoTexto
                        label="Nome completo *"
                        value={nome}
                        onChange={e => setNome(e.target.value)}
                        placeholder="Nome do contribuinte"
                    />

                    <CampoTexto
                        label="CPF *"
                        value={cpf}
                        onChange={e => setCpf(e.target.value)}
                        placeholder="000.000.000-00"
                    />

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="email@exemplo.com"
                    />

                    <CampoTexto
                        label="Telefone"
                        value={telefone}
                        onChange={e => setTelefone(e.target.value)}
                        placeholder="(00) 00000-0000"
                    />
                </div>

                <CampoTexto
                    label="Endereço do imóvel *"
                    value={endereco}
                    onChange={e => setEndereco(e.target.value)}
                    placeholder="Rua, número e bairro"
                />

                <div className="grade-formulario">
                    <div className="campo-texto">
                        <label>Área de contribuição *</label>
                        <select
                            value={areaId}
                            onChange={e => setAreaId(e.target.value)}
                        >
                            <option value="">Selecione uma área</option>
                            {areas.map(area => (
                                <option key={area.id} value={area.id}>
                                    {area.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    <CampoTexto
                        label="Metragem do imóvel (m²) *"
                        tipo="number"
                        value={metragem}
                        onChange={e => setMetragem(e.target.value)}
                        placeholder="Ex.: 100"
                    />
                </div>

                {areaId && metragem && Number(metragem) > 0 && (
                    <p className="previa-valor">
                        Valor estimado do IPTU: {
                            (
                                Number(metragem) *
                                Number(areas.find(
                                    area => String(area.id) === String(areaId)
                                )?.valor_m2 || 0)
                            ).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })
                        }
                    </p>
                )}

                <Botao tipo="submit">Cadastrar contribuinte</Botao>

                {mensagem && <p className="mensagem">{mensagem}</p>}
            </form>

            <div className="painel-tabela">
                <h2>Contribuintes cadastrados</h2>

                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>CPF</th>
                                <th>Área</th>
                                <th>IPTU</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {contribuintes.map(item => (
                                <tr key={item.id}>
                                    <td>{item.nome}</td>
                                    <td>{item.cpf}</td>
                                    <td>{item.areas?.nome || '-'}</td>
                                    <td>
                                        {Number(item.valor_iptu).toLocaleString(
                                            'pt-BR',
                                            { style: 'currency', currency: 'BRL' }
                                        )}
                                    </td>
                                    <td>
                                        <button
                                            className="botao-excluir"
                                            onClick={() => excluirContribuinte(item.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {contribuintes.length === 0 && (
                                <tr>
                                    <td colSpan="5">
                                        Nenhum contribuinte cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Contribuintes
