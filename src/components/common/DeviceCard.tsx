import { FiSmartphone, FiMonitor, FiTablet, FiShield } from 'react-icons/fi'

export interface Device {
  id: string
  name: string
  type: 'phone' | 'laptop' | 'tablet'
  os: string
  online: boolean
  trusted: boolean
  lastSeen?: string
}

interface DeviceCardProps {
  device: Device
  onTrust?: (id: string) => void
  onSelect?: (device: Device) => void
}

const deviceIcons = {
  phone: <FiSmartphone />,
  laptop: <FiMonitor />,
  tablet: <FiTablet />,
}

export function DeviceCard({ device, onTrust, onSelect }: DeviceCardProps) {
  return (
    <div
      className={`device-card ${device.trusted ? 'trusted' : ''}`}
      onClick={() => onSelect?.(device)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onSelect?.(device) }}
    >
      <div className="device-card__icon">
        {deviceIcons[device.type]}
      </div>
      <div className="device-card__info">
        <div className="device-card__name">
          {device.name}
          {device.trusted && <span className="device-card__badge">Trusted</span>}
        </div>
        <div className="device-card__meta">
          <span className={`device-card__status ${device.online ? 'online' : 'offline'}`} />
          <span>{device.online ? 'Online' : 'Offline'}</span>
          <span>•</span>
          <span>{device.os}</span>
        </div>
      </div>
      {!device.trusted && onTrust && (
        <div className="device-card__actions">
          <button
            className="btn btn--ghost btn--sm"
            onClick={(e) => { e.stopPropagation(); onTrust(device.id) }}
          >
            <FiShield />
            Trust
          </button>
        </div>
      )}
    </div>
  )
}
