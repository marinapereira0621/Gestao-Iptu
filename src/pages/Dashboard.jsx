
import { useEffect, useState } from 'react'
import { Users, Map, DollarSign } from 'lucide-react'
import PaginaLayout from '../component/PaginaLayout'
import { supabase } from '../supabase'

function Dashboard() {
    const [totalContribuintes, setTotalContribuintes] = useState(0)
    const [totalAreas, setTotalAreas] = useState(0)
    const [valorTotal, setValorTotal] = useState(0)

    useEffect(() => {
        buscarDados()
    }, [])

    async function buscarDados() {
        const { count: contribuintes } = await supabase
            .from('contribuintes')
            .select('*', { count: 'exact', head: true })

        const { count: areas } = await supabase
            .from('areas')
            .select('*', { count: 'exact', head: true })

        const { data } = await supabase
            .from('contribuintes')
            .select('valor_iptu')

        const total = data?.reduce(
            (soma, item) => soma + Number(item.valor_iptu || 0),
            0
        ) || 0

        setTotalContribuintes(contribuintes || 0)
        setTotalAreas(areas || 0)
        setValorTotal(total)
    }

    return (
        <PaginaLayout>
            <div className="titulo-pagina">
                <div>
                    <h1>Dashboard</h1>
                    <p>Visão geral da gestão de IPTU</p>
                </div>
            </div>

            <div className="grade-indicadores">
                <div className="indicador">
                    <div className="indicador-icone azul">
                        <Users size={25} />
                    </div>
                    <div>
                        <span>Total de contribuintes</span>
                        <h2>{totalContribuintes}</h2>
                    </div>
                </div>

                <div className="indicador">
                    <div className="indicador-icone verde">
                        <Map size={25} />
                    </div>
                    <div>
                        <span>Áreas cadastradas</span>
                        <h2>{totalAreas}</h2>
                    </div>
                </div>

                <div className="indicador">
                    <div className="indicador-icone laranja">
                        <DollarSign size={25} />
                    </div>
                    <div>
                        <span>Valor total de IPTU cadastrado</span>
                        <h2>
                            {valorTotal.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                        </h2>
                    </div>
                </div>
            </div>

            <div className="painel-informativo">
                <h2>Bem-vindo ao sistema!</h2>
                <p>
                    Utilize o menu lateral para cadastrar áreas de
                    contribuição e gerenciar os contribuintes do município.
                </p>
            </div>
        </PaginaLayout>
    )
}

export default Dashboard
