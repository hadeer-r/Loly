'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { FaFileExport } from 'react-icons/fa';
import { toast } from 'sonner';
import { exportAdminOrdersApi } from '../api/orders.api';

interface OrdersExportButtonProps {
  search: string;
  orderStatus: number | null;
}

export function OrdersExportButton({ search, orderStatus }: OrdersExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const t = useTranslations('AdminOrders');

  const exportOrders = async () => {
    setIsExporting(true);
    try {
      const response = await exportAdminOrdersApi({
        body: {
          orderIds: [],
          orderStatus,
          paymentStatus: null,
          deliveryTier: null,
          search: search.trim() || null,
          fromUtc: null,
          toUtc: null,
        },
      });
      const url = window.URL.createObjectURL(response.data);
      const anchor = document.createElement('a');
      anchor.href = url;
      const disposition = response.headers['content-disposition'];
      const serverFilename = typeof disposition === 'string'
        ? disposition.match(/filename\*?=(?:UTF-8''|\")?([^;\"]+)/i)?.[1]
        : undefined;
      anchor.download = serverFilename
        ? decodeURIComponent(serverFilename.replaceAll('"', '').trim())
        : `LolyKids_Orders_${new Date().toISOString().slice(0, 10)}.csv`;
      anchor.click();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 0);
    } catch {
      toast.error(t('exportError'));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void exportOrders()}
      disabled={isExporting}
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gray-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-loly-rose active:scale-95 disabled:opacity-50 sm:w-auto"
    >
      <FaFileExport className="text-lg" />
      {isExporting ? t('exporting') : t('exportCsv')}
    </button>
  );
}
