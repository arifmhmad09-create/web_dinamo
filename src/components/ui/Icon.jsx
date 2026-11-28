import {
  BatteryCharging,
  Cable,
  Cog,
  Gauge,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  Search,
  Store,
  Wrench,
  Zap,
} from 'lucide-react'

const icons = { BatteryCharging, Cable, Cog, Gauge, MapPin, MapPinned, MessageCircle, Phone, Search, Store, Wrench, Zap }

export default function Icon({ name, ...props }) {
  const IconComponent = icons[name] || Wrench
  return <IconComponent {...props} />
}
