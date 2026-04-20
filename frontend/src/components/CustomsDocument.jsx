import { FileText, Download, X } from 'lucide-react';

export default function CustomsDocument({ order, onClose }) {
  if (!order) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
    }}>
      <div className="glass-panel animate-fade-in" style={{ 
        width: '800px', height: '90vh', background: 'white', color: '#111', 
        padding: '0', display: 'flex', flexDirection: 'column', overflow: 'hidden' 
      }}>
        <div style={{ background: 'var(--bg-dark)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
          <div className="flex items-center gap-2 font-bold"><FileText /> Commercial Invoice & Customs Declaration</div>
          <div className="flex gap-2">
            <button className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }} onClick={() => alert('PDF Downloaded')}><Download size={16}/> Download PDF</button>
            <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }} onClick={onClose}><X size={20} /></button>
          </div>
        </div>

        <div style={{ padding: '3rem', overflowY: 'auto', flexGrow: 1 }}>
          <div className="flex justify-between mb-8" style={{ borderBottom: '2px solid #ccc', paddingBottom: '1rem' }}>
            <div>
              <h2 style={{ color: '#333' }}>COMMERCIAL INVOICE</h2>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Invoice No: {order.orderId || 'INV-10293'}</p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>Date: {new Date().toLocaleDateString()}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h3 style={{ color: '#333' }}>SmartSupply Logistics</h3>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>100 Global Trade Way</p>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>New York, NY 10001</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h4 style={{ color: '#333', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>Shipper / Exporter</h4>
              <p style={{ color: '#444', fontSize: '0.9rem' }}>Global Machinery Corp.<br/>Industrial Zone 4<br/>Shanghai, China</p>
            </div>
            <div>
              <h4 style={{ color: '#333', borderBottom: '1px solid #eee', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>Consignee / Importer</h4>
              <p style={{ color: '#444', fontSize: '0.9rem' }}>Acme Corp.<br/>Receiving Facility<br/>United States</p>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
            <thead>
              <tr style={{ background: '#f5f5f5', color: '#333' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>HS Code</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Description of Goods</th>
                <th style={{ padding: '0.75rem', textAlign: 'center', border: '1px solid #ddd' }}>Qty</th>
                <th style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>Unit Value</th>
                <th style={{ padding: '0.75rem', textAlign: 'right', border: '1px solid #ddd' }}>Total Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd', fontSize: '0.9rem' }}>8479.89.90</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd', fontSize: '0.9rem' }}>Heavy Industrial Machinery</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd', textAlign: 'center', fontSize: '0.9rem' }}>{order.quantity || 1}</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd', textAlign: 'right', fontSize: '0.9rem' }}>${((order.totalCost || 10000) / (order.quantity || 1)).toLocaleString()}</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd', textAlign: 'right', fontWeight: 'bold' }}>${(order.totalCost || 10000).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          <div style={{ borderTop: '2px solid #ccc', paddingTop: '1rem' }}>
            <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>Declaration</h4>
            <p style={{ color: '#666', fontSize: '0.85rem', fontStyle: 'italic' }}>
              We certify that this invoice is true and correct and that the goods are of the origin specified above. 
              These commodities, technology, or software were exported from the originating country in accordance with the Export Administration Regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
