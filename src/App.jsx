import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { 
  Satellite, 
  LayoutDashboard, 
  Map as MapIcon, 
  BellRing, 
  Settings, 
  Flame, 
  Activity, 
  MapPin,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Moon,
  Sun
} from 'lucide-react';
import './App.css';

// Dados mockados para os focos de incêndio
const fireHotspots = [
  { id: 1, pos: [-15.59, -56.09], severity: 'critical', temp: '42°C', area: 'Pantanal - MT' },
  { id: 2, pos: [-16.02, -57.55], severity: 'high', temp: '38°C', area: 'Cáceres - MT' },
  { id: 3, pos: [-10.88, -52.97], severity: 'critical', temp: '45°C', area: 'São Félix do Araguaia - MT' },
  { id: 4, pos: [-9.35, -54.98], severity: 'high', temp: '39°C', area: 'Novo Progresso - PA' },
  { id: 5, pos: [-8.76, -63.90], severity: 'critical', temp: '44°C', area: 'Porto Velho - RO' },
];

// Dados mockados para a lista lateral de alertas
const alerts = [
  { id: 1, time: 'Agora mesmo', message: 'Anomalia térmica severa detectada por satélite GOES-16.', location: 'São Félix do Araguaia - MT', level: 'critical' },
  { id: 2, time: 'Há 15 min', message: 'Rápida expansão de foco de calor em área de preservação.', location: 'Pantanal - MT', level: 'critical' },
  { id: 3, time: 'Há 45 min', message: 'Nível de fumaça acima do limite na região norte.', location: 'Porto Velho - RO', level: 'high' },
  { id: 4, time: 'Há 2 horas', message: 'Aumento de temperatura de superfície.', location: 'Novo Progresso - PA', level: 'high' }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLightMode, setIsLightMode] = useState(false);

  // Aplica o tema na tag <body>
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [isLightMode]);

  return (
    <div className="app-container">
      {/* Sidebar de Navegação */}
      <aside className="sidebar">
        <div className="brand">
          <Satellite className="brand-icon" size={32} />
          <span>OrbitGuard</span>
        </div>
        
        <nav className="nav-menu">
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} 
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'monitoramento' ? 'active' : ''}`} 
            onClick={() => setActiveTab('monitoramento')}
          >
            <MapIcon size={20} />
            <span>Monitoramento</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'alertas' ? 'active' : ''}`} 
            onClick={() => setActiveTab('alertas')}
          >
            <BellRing size={20} />
            <span>Alertas</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'configuracoes' ? 'active' : ''}`} 
            onClick={() => setActiveTab('configuracoes')}
          >
            <Settings size={20} />
            <span>Configurações</span>
          </div>
          
        </nav>
      </aside>

      {/* Conteúdo Principal */}
      <main className="main-content">
        <header>
          <h1 className="header-title">
            {activeTab === 'dashboard' && 'Monitoramento em Tempo Real'}
            {activeTab === 'monitoramento' && 'Mapa Espacial Global'}
            {activeTab === 'alertas' && 'Histórico de Ocorrências'}
            {activeTab === 'configuracoes' && 'Configurações do Sistema'}
          </h1>
          <p className="header-subtitle">Análise IA de dados orbitais e sensores ambientais - Atualizado há 10 seg</p>
        </header>

        {/* TELA: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            <div className="stats-grid">
              <div className="glass-panel stat-card success">
                <div className="stat-header"><span>Áreas Monitoradas</span><ShieldCheck size={20} color="var(--success-color)" /></div>
                <div className="stat-value">12.4M ha</div>
              </div>
              <div className="glass-panel stat-card danger">
                <div className="stat-header"><span>Focos Ativos (24h)</span><Flame size={20} color="var(--danger-color)" /></div>
                <div className="stat-value">147</div>
              </div>
              <div className="glass-panel stat-card warning">
                <div className="stat-header"><span>Nível de Risco Médio</span><Activity size={20} color="var(--warning-color)" /></div>
                <div className="stat-value">Alto</div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-header"><span>Eficiência de Resposta</span><TrendingUp size={20} color="var(--accent-color)" /></div>
                <div className="stat-value">+34%</div>
              </div>
            </div>

            <div className="dashboard-body">
              <div className="map-container">
                <div className="map-overlay">
                  <div className="live-indicator"></div><span>Conexão via Satélite Ativa</span>
                </div>
                <MapContainer center={[-13.0, -56.0]} zoom={5} style={{ height: '100%', width: '100%' }} zoomControl={false}>
                  <TileLayer 
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
                    attribution="Tiles &copy; Esri"
                  />
                  {fireHotspots.map(hotspot => (
                    <CircleMarker key={hotspot.id} center={hotspot.pos} radius={hotspot.severity === 'critical' ? 12 : 8} fillColor={hotspot.severity === 'critical' ? '#ef4444' : '#f59e0b'} color={hotspot.severity === 'critical' ? '#b91c1c' : '#d97706'} weight={2} fillOpacity={0.6}>
                      <Popup className="custom-popup">
                        <div style={{color: '#1f2937', fontWeight: 600}}>Alerta: {hotspot.area}</div>
                        <div style={{color: '#4b5563', fontSize: '12px'}}>Temperatura Superfície: {hotspot.temp}</div>
                      </Popup>
                    </CircleMarker>
                  ))}
                </MapContainer>
              </div>

              <div className="glass-panel alerts-panel">
                <div className="panel-header">
                  <div className="panel-title"><BellRing size={18} /><span>Alertas Recentes</span></div>
                </div>
                <div className="alerts-list custom-scrollbar">
                  {alerts.map(alert => (
                    <div key={alert.id} className={`alert-item ${alert.level}`}>
                      <div className="alert-icon"><Flame size={20} color={alert.level === 'critical' ? 'var(--danger-color)' : 'var(--warning-color)'} /></div>
                      <div className="alert-content">
                        <span className="alert-time">{alert.time}</span>
                        <span className="alert-message">{alert.message}</span>
                        <span className="alert-location"><MapPin size={12} />{alert.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* TELA: MONITORAMENTO */}
        {activeTab === 'monitoramento' && (
          <div className="map-container" style={{ minHeight: '600px' }}>
            <div className="map-overlay">
              <div className="live-indicator"></div><span>Satélite CBERS-4A (Modo Alta Resolução)</span>
            </div>
            <MapContainer center={[-10.0, -52.0]} zoom={6} style={{ height: '100%', width: '100%' }}>
              <TileLayer 
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" 
                attribution="Tiles &copy; Esri"
              />
              {fireHotspots.map(hotspot => (
                <CircleMarker key={hotspot.id} center={hotspot.pos} radius={hotspot.severity === 'critical' ? 16 : 12} fillColor={hotspot.severity === 'critical' ? '#ef4444' : '#f59e0b'} color={hotspot.severity === 'critical' ? '#b91c1c' : '#d97706'} weight={2} fillOpacity={0.6}>
                  <Popup className="custom-popup">
                    <div style={{color: '#1f2937', fontWeight: 600}}>Análise Orbital Expandida</div>
                    <div style={{color: '#4b5563', fontSize: '12px'}}>Região: {hotspot.area}</div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        )}

        {/* TELA: ALERTAS */}
        {activeTab === 'alertas' && (
          <div className="glass-panel" style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ marginBottom: '20px', color: 'var(--text-primary)' }}>Registro de Focos Detectados</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', paddingRight: '12px' }} className="custom-scrollbar">
              {[...alerts, {id: 5, time: 'Ontem', message: 'Foco de incêndio contido por brigada local após emissão de alerta.', location: 'Cáceres - MT', level: 'success'}].map((alert) => (
                <div key={alert.id} style={{ display: 'flex', gap: '20px', padding: '20px', background: 'var(--alert-bg)', borderRadius: '12px', alignItems: 'center', border: '1px solid var(--panel-border)' }}>
                  {alert.level === 'success' ? <CheckCircle2 size={28} color="var(--success-color)"/> : <Flame size={28} color={alert.level === 'critical' ? 'var(--danger-color)' : 'var(--warning-color)'} />}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '16px', color: 'var(--text-primary)' }}>{alert.message}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={14} /> {alert.location}
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{alert.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TELA: CONFIGURAÇÕES */}
        {activeTab === 'configuracoes' && (
          <div className="glass-panel" style={{ padding: '32px', flex: 1 }}>
            <h2 style={{ marginBottom: '32px', color: 'var(--text-primary)' }}>Integrações de Inteligência Artificial e Sensores</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '700px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid var(--panel-border)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text-primary)' }}>Aparência do Sistema</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Alternar entre visualização de tema claro ou escuro.</div>
                </div>
                <div 
                  onClick={() => setIsLightMode(!isLightMode)}
                  style={{ background: 'var(--alert-bg)', color: 'var(--text-primary)', border: '1px solid var(--panel-border)', padding: '8px 16px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
                  {isLightMode ? 'Ativar Modo Escuro' : 'Ativar Modo Claro'}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid var(--panel-border)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text-primary)' }}>Sensibilidade da Rede Neural</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Ajusta o limiar de detecção de anomalias térmicas. Níveis mais altos podem gerar falsos positivos.</div>
                </div>
                <div style={{ background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-color)', border: '1px solid var(--accent-color)', padding: '8px 16px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}>Alta Precisão</div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid var(--panel-border)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text-primary)' }}>Notificação Automática de Autoridades</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Dispara um aviso via API para Defesa Civil e bombeiros da região ao detectar risco crítico.</div>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success-color)', border: '1px solid var(--success-color)', padding: '8px 16px', borderRadius: '6px', fontWeight: 600, cursor: 'pointer' }}>Ativado</div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '18px', color: 'var(--text-primary)' }}>Constelações de Satélites Sincronizadas</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Sensores orbitais ativos fornecendo dados em tempo real para o OrbitGuard.</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ background: 'var(--alert-bg)', color: 'var(--text-primary)', border: '1px solid var(--panel-border)', padding: '6px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 600 }}>GOES-16</span>
                  <span style={{ background: 'var(--alert-bg)', color: 'var(--text-primary)', border: '1px solid var(--panel-border)', padding: '6px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 600 }}>CBERS-4A</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
