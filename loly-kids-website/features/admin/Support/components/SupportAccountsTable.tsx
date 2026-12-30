'use client';

import { useTranslations } from 'next-intl';
import { KeyRound, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import type { SupportAccount } from '../support.types';

export default function SupportAccountsTable({ accounts, onEdit, onChangePassword, onDelete, onReactivate, reactivatingId }: {
  accounts: SupportAccount[];
  onEdit: (account: SupportAccount) => void;
  onChangePassword: (account: SupportAccount) => void;
  onDelete: (account: SupportAccount) => void;
  onReactivate: (id: string) => void;
  reactivatingId?: string;
}) {
  const t = useTranslations('AdminSupport');
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t('fullName')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('phone')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('status')}</th>
            <th className="px-5 py-5 text-center font-serif font-bold">{t('actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {accounts.map((account) => (
            <tr key={account.id} className="transition-colors hover:bg-loly-pink/5">
              <td className="px-5 py-5 text-center font-bold text-gray-800">{account.fullName}</td>
              <td dir="ltr" className="px-5 py-5 text-center  text-sm text-gray-600">{account.phone}</td>
              <td className="px-5 py-5 text-center"><span className={`rounded-full px-3 py-1 text-[10px] font-bold ${account.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>{account.isActive ? t('active') : t('inactive')}</span></td>
              <td className="px-5 py-5 text-center">
                <div className="flex justify-center gap-2">
                  <button type="button" onClick={() => onEdit(account)} aria-label={t('editAccessible', { name: account.fullName })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-loly-sky/10 hover:text-loly-sky"><Pencil size={16} /></button>
                  <button type="button" onClick={() => onChangePassword(account)} aria-label={t('changePasswordAccessible', { name: account.fullName })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-loly-sky/10 hover:text-loly-sky"><KeyRound size={16} /></button>
                  {!account.isActive && <button type="button" onClick={() => onReactivate(account.id)} disabled={reactivatingId === account.id} aria-label={t('reactivateAccessible', { name: account.fullName })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-green-50 hover:text-green-600 disabled:opacity-60"><RotateCcw size={16} /></button>}
                  <button type="button" onClick={() => onDelete(account)} aria-label={t('deleteAccessible', { name: account.fullName })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
