'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaSearch } from 'react-icons/fa';
import { Plus } from 'lucide-react';
import { useRemoteZones } from '../hooks/useRemoteZones';
import type { RemoteZone } from '../remote-zones.types';
import RemoteZonesTable from './RemoteZonesTable';
import RemoteZoneFormDialog from './RemoteZoneFormDialog';
import DeleteRemoteZoneDialog from './DeleteRemoteZoneDialog';

export default function RemoteZonesClient() {
  const t = useTranslations('AdminRemoteZones');
  const locale = useLocale();
  const query = useRemoteZones();
  const [search, setSearch] = useState('');
  const [editingZone, setEditingZone] = useState<RemoteZone | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deletingZone, setDeletingZone] = useState<RemoteZone | null>(null);
  const filteredZones = useMemo(() => {
    const value = search.trim().toLocaleLowerCase(locale);
    return (query.data ?? []).filter((zone) => `${zone.governorate} ${zone.district ?? ''}`.toLocaleLowerCase(locale).includes(value));
  }, [query.data, search, locale]);

  const closeForm = () => { setIsCreateOpen(false); setEditingZone(null); };
  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-gray-50 pb-20">
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div><h1 className="font-serif text-3xl font-bold text-gray-800">{t('title')}</h1><p className="text-sm text-gray-400">{t('description')}</p></div>
          <button type="button" onClick={() => setIsCreateOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-sky px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-gray-800 sm:w-auto"><Plus size={18} />{t('addZone')}</button>
        </header>
        <div className="mb-8 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative max-w-xl"><FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('searchPlaceholder')} className="w-full rounded-xl bg-gray-50 py-3 ps-12 pe-4 outline-none focus:ring-2 focus:ring-loly-sky" /></div>
        </div>
        <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
          {query.isLoading ? <div className="p-12 text-center text-sm text-gray-400">{t('loading')}</div>
            : query.isError ? <div className="p-12 text-center"><p className="font-semibold text-red-500">{t('loadError')}</p><button type="button" onClick={() => void query.refetch()} className="mt-2 text-sm font-bold text-loly-sky hover:underline">{t('tryAgain')}</button></div>
              : filteredZones.length === 0 ? <div className="p-12 text-center"><p className="font-semibold text-gray-700">{search ? t('noMatches') : t('emptyTitle')}</p><p className="mt-1 text-sm text-gray-400">{search ? t('noSearchResults') : t('emptyDescription')}</p></div>
                : <RemoteZonesTable zones={filteredZones} onEdit={setEditingZone} onDelete={setDeletingZone} />}
        </section>
        {(isCreateOpen || editingZone) && <RemoteZoneFormDialog key={editingZone?.id ?? 'create'} zone={editingZone ?? undefined} onClose={closeForm} />}
        {deletingZone && <DeleteRemoteZoneDialog zone={deletingZone} onClose={() => setDeletingZone(null)} />}
      </main>
    </div>
  );
}
