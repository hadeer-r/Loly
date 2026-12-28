'use client';

import type { RemoteZone } from '../remote-zones.types';
import CreateRemoteZoneForm from './CreateRemoteZoneForm';
import EditRemoteZoneForm from './EditRemoteZoneForm';

export default function RemoteZoneFormDialog({ zone, onClose }: { zone?: RemoteZone; onClose: () => void }) {
  return zone ? <EditRemoteZoneForm zone={zone} onClose={onClose} /> : <CreateRemoteZoneForm onClose={onClose} />;
}
