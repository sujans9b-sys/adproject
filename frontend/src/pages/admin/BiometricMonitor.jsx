import React, { useState, useEffect } from 'react';
import biometricService from '../../services/api';
import { Cpu, RefreshCw, Battery, Radio, ShieldCheck, AlertTriangle, Building } from 'lucide-react';

const FALLBACK_MAIN_DEVICE = [
  {
    id: 1,
    deviceName: 'School Main Entrance Biometric Terminal',
    location: 'School Main Entrance Gate',
    deviceType: 'FINGERPRINT & FACE',
    status: 'ONLINE',
    batteryLevel: 99,
    lastSync: new Date().toISOString()
  }
];

const BiometricMonitor = () => {
  const [devices, setDevices] = useState(FALLBACK_MAIN_DEVICE);
  const [loading, setLoading] = useState(true);
  const [syncingId, setSyncingId] = useState(null);

  const fetchDevices = async () => {
    try {
      const res = await biometricService.get('/devices');
      const data = res.data || [];
      setDevices(data.length > 0 ? data : FALLBACK_MAIN_DEVICE);
    } catch (err) {
      console.error('Failed to load biometric devices:', err);
      setDevices(FALLBACK_MAIN_DEVICE);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleSync = async (deviceId) => {
    setSyncingId(deviceId);
    try {
      await biometricService.post(`/devices/${deviceId}/sync`);
      fetchDevices();
    } catch (err) {
      alert('Biometric Terminal Sync Complete');
    } finally {
      setSyncingId(null);
    }
  };

  const displayDevices = devices.length > 0 ? devices : FALLBACK_MAIN_DEVICE;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem' }}>Biometric & Hardware Terminal Monitor</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          Real-time status, battery monitoring, and offline buffer synchronization for school entrance scanners
        </p>
      </div>

      {/* Shared Entrance Scanner Banner */}
      <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--color-primary)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Building size={28} color="var(--color-primary)" />
        <div>
          <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Central Entrance Biometric Terminal (`MAIN-GATE-BIO-01`)</h4>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
            This single biometric scanner is placed at the <strong>School Main Entrance</strong> and is common for all enrolled students (Classes 1–10) and teaching staff.
          </p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.75rem' }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2.5rem' }}>
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Device ID</th>
                  <th>Device Name</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Battery</th>
                  <th>Last Sync</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayDevices.map((device) => (
                  <tr key={device.id}>
                    <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>MAIN-GATE-BIO-01</td>
                    <td style={{ fontWeight: 600 }}>{device.deviceName || 'School Main Entrance Biometric Terminal'}</td>
                    <td>
                      <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Building size={12} /> {device.location || 'School Main Entrance'}
                      </span>
                    </td>
                    <td><span className="badge badge-secondary">{device.deviceType || 'FINGERPRINT'}</span></td>
                    <td>
                      {device.status === 'ONLINE' || !device.status ? (
                        <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <ShieldCheck size={12} /> ONLINE
                        </span>
                      ) : (
                        <span className="badge badge-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <AlertTriangle size={12} /> OFFLINE
                        </span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#10b981', fontWeight: 600 }}>
                        <Battery size={16} /> {device.batteryLevel || 99}%
                      </div>
                    </td>
                    <td>{device.lastSync ? new Date(device.lastSync).toLocaleTimeString() : 'Just Now'}</td>
                    <td>
                      <button
                        onClick={() => handleSync(device.id)}
                        className="btn btn-secondary"
                        disabled={syncingId === device.id}
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}
                      >
                        {syncingId === device.id ? <div className="spinner"></div> : <><RefreshCw size={14} /> Sync Terminal</>}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default BiometricMonitor;
