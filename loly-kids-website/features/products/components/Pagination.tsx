import MuiPagination from '@mui/material/Pagination';
import { useLocale } from 'next-intl';
type PaginationItemType = 'page' | 'first' | 'last' | 'next' | 'previous' | 'start-ellipsis' | 'end-ellipsis';

export default function Pagination({ page, totalPages, onChange, getItemAriaLabel }: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  getItemAriaLabel?: (type: PaginationItemType, page: number | null) => string;
}) {
  const locale = useLocale();
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-10">
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onChange(value)}
        getItemAriaLabel={getItemAriaLabel}
        color="primary"
        shape="rounded"
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
      />
    </div>
  );
}
