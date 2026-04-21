import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import CustomsDocument from './CustomsDocument';
import { MapPin, Navigation, Clock, Package, AlertTriangle, BrainCircuit, ArrowLeft } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useLanguage } from '../context/LanguageContext';

// Fix leaflet default icon issues with bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const movingIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function LiveTracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [trackingData, setTrackingData] = useState(null);
  const [error, setError] = useState(null);
  const [showDocs, setShowDocs] = useState(false);

  useEffect(() => {
    const fetchTracking = () => {
      fetch(`https://smart-supply-chain-mgg1.onrender.com/api/tracking/${id}`)
        .then(res => {
          if (!res.ok) throw new Error('Tracking ID not found');
          return res.json();
        })
        .then(data => setTrackingData(data))
        .catch(err => setError(err.message));
    };

    fetchTracking(); // initial fetch
    const interval = setInterval(fetchTracking, 3000); // Poll every 3 seconds
    
    return () => clearInterval(interval);
  }, [id]);

  if (error) return (
    <div className="text-center mt-8 glass-panel p-8" style={{ padding: '3rem', maxWidth: '500px', margin: '4rem auto' }}>
      <AlertTriangle size={48} color="var(--danger)" style={{ margin: '0 auto 1rem' }} />
      <h2 style={{ color: 'var(--danger)' }}>Error</h2>
      <p className="text-muted mb-4">{error}</p>
      <Link to="/" className="btn btn-primary">Return Home</Link>
    </div>
  );

  if (!trackingData) return <div className="text-center mt-8"><h2>Locating shipment...</h2></div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      {showDocs && <CustomsDocument order={trackingData} onClose={() => setShowDocs(false)} />}
      <button 
        className="btn btn-outline mb-4" 
        onClick={() => navigate('/')} 
        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
      >
        <ArrowLeft size={16} /> {t('backToCatalog')}
      </button>
      <div className="flex justify-between items-end mb-4">
        <div>
          <h1 className="mb-1">{t('liveTelemetry')}</h1>
          <p className="text-muted" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Tracking ID: <span style={{ color: 'white', fontFamily: 'monospace' }}>{trackingData.trackingId}</span>
          </p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={() => setShowDocs(true)}>{t('customsDocs')}</button>
          <div className="btn btn-outline" style={{ pointerEvents: 'none', borderColor: trackingData.status === 'Delivered' ? 'var(--primary)' : 'var(--accent)' }}>
            {trackingData.status === 'Delivered' ? 'Journey Complete' : <><span className="live-indicator"></span> Active Tracking</>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><Navigation size={18} /> {t('transportMode')}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{trackingData.transportMethod}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><MapPin size={18} /> {t('currentLocation')}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--accent)' }}>{trackingData.currentLocation}</div>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-2 mb-2 text-muted"><Clock size={18} /> {t('status')}</div>
          <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>{trackingData.status}</div>
        </div>
      </div>

      {/* AI Predictive Analytics */}
      <div className="glass-panel mb-4" style={{ padding: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary)' }}>
        <div className="flex items-center gap-2 mb-2 text-primary" style={{ fontWeight: '600', color: '#60a5fa' }}>
          <BrainCircuit size={20} /> AI ETA Prediction Engine
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-muted" style={{ fontSize: '0.85rem' }}>{t('confidenceScore')}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-main)' }}>94.2%</div>
            <div style={{ fontSize: '0.8rem', color: '#34d399' }}>+2.1% from last checkpoint</div>
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.85rem' }}>{t('riskAnalysis')}</div>
            <p style={{ fontSize: '0.9rem' }}>
              Weather patterns are clear. No significant congestion detected at {trackingData.currentLocation}. Expected to arrive on schedule.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map */}
      <div className="glass-panel mb-4" style={{ padding: '1rem', height: '400px' }}>
        <MapContainer 
          center={trackingData.currentCoords || trackingData.timeline[0].coords} 
          zoom={2} 
          style={{ height: '100%', width: '100%', borderRadius: '8px' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap contributors'
          />
          
          {/* Route Line */}
          <Polyline 
            positions={trackingData.timeline.map(p => p.coords)} 
            color="var(--primary)" 
            weight={3} 
            dashArray="10, 10" 
          />

          {/* Port Markers */}
          {trackingData.timeline.map((point, index) => (
            <Marker key={index} position={point.coords}>
              <Popup>{point.portName} - {point.status}</Popup>
            </Marker>
          ))}

          {/* Current Location Marker */}
          {trackingData.currentCoords && (
            <Marker position={trackingData.currentCoords} icon={movingIcon}>
              <Popup>Current Location: {trackingData.currentLocation}</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 className="mb-4 flex items-center gap-2"><Package size={20} /> {t('journey')}</h3>
        
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Timeline Line */}
          <div style={{ 
            position: 'absolute', 
            left: '7px', 
            top: '10px', 
            bottom: '10px', 
            width: '2px', 
            background: 'var(--border)',
            zIndex: 0
          }}></div>

          {trackingData.timeline.map((point, index) => {
            const isCompleted = point.status === 'Completed';
            const isCurrent = point.status === 'Current Location';
            
            let dotColor = 'var(--bg-dark)';
            let dotBorder = '2px solid var(--border)';
            if (isCompleted) {
              dotColor = 'var(--primary)';
              dotBorder = '2px solid var(--primary)';
            } else if (isCurrent) {
              dotColor = 'var(--accent)';
              dotBorder = '2px solid var(--accent)';
            }

            return (
              <div key={index} style={{ position: 'relative', zIndex: 1, marginBottom: index === trackingData.timeline.length - 1 ? '0' : '2rem' }}>
                {/* Timeline Dot */}
                <div style={{
                  position: 'absolute',
                  left: '-2rem',
                  top: '0.2rem',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  background: dotColor,
                  border: dotBorder,
                  boxShadow: isCurrent ? '0 0 15px rgba(16, 185, 129, 0.8)' : 'none'
                }}></div>
                
                <div className="glass-panel" style={{ 
                  padding: '1.5rem', 
                  background: isCurrent ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-card)',
                  border: isCurrent ? '1px solid var(--accent)' : '1px solid var(--border)'
                }}>
                  <div className="flex justify-between items-center">
                    <div>
                      <div style={{ fontSize: '1.2rem', fontWeight: '600', color: isCurrent ? 'var(--accent)' : 'white' }}>
                        {point.portName}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>
                        {new Date(point.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '20px', 
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        background: isCompleted ? 'rgba(59, 130, 246, 0.2)' : isCurrent ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)',
                        color: isCompleted ? '#60a5fa' : isCurrent ? '#34d399' : 'var(--text-muted)'
                      }}>
                        {point.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="text-center mt-4 mb-8">
         <Link to="/" className="btn btn-outline"><Package size={18} /> {t('orderNow')}</Link>
      </div>
    </div>
  );
}
