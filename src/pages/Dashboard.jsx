import { useEffect, useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const COLORS = ['#4f8ef7', '#f7694f', '#4fd9a0', '#f7c84f', '#c084fc', '#38bdf8', '#fb923c']

function contarPor(dados, campo) {
  const mapa = {}
  dados.forEach(d => {
    const val = d[campo] || 'Não informado'
    mapa[val] = (mapa[val] || 0) + 1
  })
  return Object.entries(mapa)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10)
}

function demissoesPorAno(dados) {
  const mapa = {}
  dados.forEach(d => {
    if (!d.demissao || d.demissao === 'None') return
    const ano = d.demissao.substring(0, 4)
    mapa[ano] = (mapa[ano] || 0) + 1
  })
  return Object.entries(mapa)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

function Card({ title, children }) {
  return (
    <div style={{
      background: '#111318',
      border: '1px solid #1e2229',
      borderRadius: 14,
      padding: '24px',
    }}>
      <p style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 700,
        fontSize: 13,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: '#7a8099',
        marginBottom: 20,
      }}>{title}</p>
      {children}
    </div>
  )
}

function KpiCard({ label, value, color = '#4f8ef7' }) {
  return (
    <div style={{
      background: '#111318',
      border: '1px solid #1e2229',
      borderRadius: 14,
      padding: '24px',
    }}>
      <p style={{ color: '#7a8099', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>{label}</p>
      <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 36, color }}>{value}</p>
    </div>
  )
}

const tooltipStyle = {
  contentStyle: { background: '#1a1d24', border: '1px solid #2a2d36', borderRadius: 8, fontSize: 12 },
  labelStyle: { color: '#e8eaf0', fontFamily: 'Syne, sans-serif' },
  itemStyle: { color: '#7a8099' },
}

export default function Dashboard({ token, onLogout }) {
  const [dados, setDados] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/v1/rh_desligamento', {
      headers: { Authorization: token }
    })
      .then(r => {
        if (r.status === 401) { onLogout(); return null }
        return r.json()
      })
      .then(d => {
        if (!d) return
        if (Array.isArray(d)) {
          setDados(d)
        } else {
          setError('Erro ao carregar dados: ' + (d.error || JSON.stringify(d)))
        }
      })
      .catch(() => setError('Erro ao conectar na API.'))
      .finally(() => setLoading(false))
  }, [token])

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7a8099' }}>
      <span style={{ fontFamily: 'Syne, sans-serif', fontSize: 18 }}>Carregando dados...</span>
    </div>
  )

  if (error) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <span style={{ color: '#f7694f', fontFamily: 'Syne, sans-serif', fontSize: 18 }}>Erro</span>
      <span style={{ color: '#7a8099', fontSize: 13, maxWidth: 500, textAlign: 'center' }}>{error}</span>
      <button onClick={onLogout} style={{ background: '#1e2229', border: 'none', color: '#7a8099', borderRadius: 8, padding: '8px 16px', cursor: 'pointer' }}>
        Voltar ao login
      </button>
    </div>
  )

  const ativos     = dados.filter(d => !d.demissao || d.demissao === 'None').length
  const desligados = dados.filter(d => d.demissao && d.demissao !== 'None').length
  const porSetor   = contarPor(dados, 'dessetordesp')
  const porFuncao  = contarPor(dados, 'nomefuncao')
  const porCidade  = contarPor(dados, 'nomcid')
  const porSexo    = contarPor(dados, 'sexo')
  const porAno     = demissoesPorAno(dados)

  return (
    <div style={{ minHeight: '100vh', background: '#0a0c10' }}>

      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px', height: 64,
        borderBottom: '1px solid #1e2229',
        background: '#0d0f14',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4f8ef7', boxShadow: '0 0 8px #4f8ef7' }} />
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: '#e8eaf0' }}>
            Dashboard RH
          </span>
          <span style={{ color: '#3a4050', fontSize: 12 }}>· Cifal Comercial</span>
        </div>
        <button onClick={onLogout} style={{
          background: 'transparent', border: '1px solid #1e2229',
          color: '#7a8099', borderRadius: 8, padding: '6px 14px',
          fontSize: 12, cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
        }}>
          Sair
        </button>
      </header>

      {/* Content */}
      <main style={{ padding: '32px', maxWidth: 1400, margin: '0 auto' }}>

        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, marginBottom: 4 }}>
            Visão Geral de Pessoal
          </h1>
          <p style={{ color: '#7a8099' }}>Dados dos últimos 2 anos · {dados.length} registros carregados</p>
        </div>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
          <KpiCard label="Total de Registros" value={dados.length} color="#4f8ef7" />
          <KpiCard label="Ativos" value={ativos} color="#4fd9a0" />
          <KpiCard label="Desligados" value={desligados} color="#f7694f" />
          <KpiCard label="Setores" value={new Set(dados.map(d => d.dessetordesp)).size} color="#f7c84f" />
        </div>

        {/* Charts row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
          <Card title="Demissões por Ano">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={porAno} barSize={32}>
                <XAxis dataKey="name" tick={{ fill: '#7a8099', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#7a8099', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value" fill="#4f8ef7" radius={[6, 6, 0, 0]} name="Demissões" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Distribuição por Sexo">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={porSexo} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  dataKey="value" paddingAngle={3}>
                  {porSexo.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip {...tooltipStyle} />
                <Legend iconType="circle" iconSize={8}
                  formatter={v => <span style={{ color: '#7a8099', fontSize: 12 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Charts row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          <Card title="Top 10 — Setores">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={porSetor} layout="vertical" barSize={14}>
                <XAxis type="number" tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value" fill="#4fd9a0" radius={[0, 6, 6, 0]} name="Funcionários" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card title="Top 10 — Funções">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={porFuncao} layout="vertical" barSize={14}>
                <XAxis type="number" tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={110} tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value" fill="#f7694f" radius={[0, 6, 6, 0]} name="Funcionários" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Charts row 3 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
          <Card title="Top 10 — Cidades">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={porCidade} barSize={28}>
                <XAxis dataKey="name" tick={{ fill: '#7a8099', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#7a8099', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value" fill="#f7c84f" radius={[6, 6, 0, 0]} name="Funcionários" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

      </main>
    </div>
  )
}