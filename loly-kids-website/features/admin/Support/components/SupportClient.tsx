'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Plus } from 'lucide-react';
import Pagination from '../../../products/components/Pagination';
import { useSupportAccounts } from '../hooks/useSupportAccounts';
import { useReactivateSupportAccount } from '../hooks/useReactivateSupportAccount';
import type { SupportAccount } from '../support.types';
import SupportAccountsTable from './SupportAccountsTable';
import CreateSupportAccountForm from './CreateSupportAccountForm';
import EditSupportAccountForm from './EditSupportAccountForm';
import ChangeSupportPasswordForm from './ChangeSupportPasswordForm';
import DeleteSupportAccountDialog from './DeleteSupportAccountDialog';

const pageSize = 20;

export default function SupportClient() {
  const t = useTranslations('AdminSupport');
  const locale = useLocale();
  const [page, setPage] = useState(1);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<SupportAccount | null>(null);
  const [passwordAccount, setPasswordAccount] = useState<SupportAccount | null>(null);
  const [deletingAccount, setDeletingAccount] = useState<SupportAccount | null>(null);
  const query = useSupportAccounts({ page, pageSize });
  const reactivateMutation = useReactivateSupportAccount();
  const accounts = query.data?.items ?? [];
  const totalPages = Math.ceil((query.data?.totalCount ?? 0) / pageSize);

  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div><h1 className="font-serif text-3xl font-bold text-gray-800">{t('title')}</h1><p className="text-sm text-gray-400">{t('description')}</p></div>
          <button type="button" onClick={() => setIsCreateOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-sky px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-gray-800 sm:w-auto"><Plus size={18} />{t('addAccount')}</button>
        </header>
        <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
          {query.isLoading ? <div className="p-12 text-center text-sm text-gray-400">{t('loading')}</div>
            : query.isError ? <div className="p-12 text-center"><p className="font-semibold text-red-500">{t('loadError')}</p><button type="button" onClick={() => void query.refetch()} className="mt-2 text-sm font-bold text-loly-sky hover:underline">{t('tryAgain')}</button></div>
              : accounts.length === 0 ? <div className="p-12 text-center"><p className="font-semibold text-gray-700">{t('emptyTitle')}</p><p className="mt-1 text-sm text-gray-400">{t('emptyDescription')}</p></div>
                : <SupportAccountsTable
                  accounts={accounts}
                  onEdit={setEditingAccount}
                  onChangePassword={setPasswordAccount}
                  onDelete={setDeletingAccount}
                  onReactivate={(id) => reactivateMutation.mutate(id)}
                  reactivatingId={reactivateMutation.isPending ? reactivateMutation.variables : undefined}
                />}
        </section>
        {!query.isLoading && !query.isError && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
        {isCreateOpen && <CreateSupportAccountForm onClose={() => setIsCreateOpen(false)} />}
        {editingAccount && <EditSupportAccountForm account={editingAccount} onClose={() => setEditingAccount(null)} />}
        {passwordAccount && <ChangeSupportPasswordForm account={passwordAccount} onClose={() => setPasswordAccount(null)} />}
        {deletingAccount && <DeleteSupportAccountDialog account={deletingAccount} onClose={() => setDeletingAccount(null)} />}
      </main>
    </div>
  );
}
