'use client';

import { useTranslations } from 'next-intl';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { useDeleteProduct } from '../hooks/useDeleteProduct';
import type { AdminProduct } from '../products.types';

interface DeleteProductDialogProps {
  product: AdminProduct;
  onClose: () => void;
}

export default function DeleteProductDialog({
  product,
  onClose,
}: DeleteProductDialogProps) {
  const t = useTranslations('AdminProducts');
  const remove = useDeleteProduct();

  const handleClose = () => {
    if (remove.isPending) return;
    onClose();
  };

  const handleDelete = () => {
    remove.mutate(product.id, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Dialog open onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle className="font-bold">{t('deleteProduct')}</DialogTitle>

      <DialogContent>
        <DialogContentText>
          {t('confirmDelete', { name: product.name })}
        </DialogContentText>
      </DialogContent>

      <DialogActions className="p-4">
        <Button onClick={handleClose} disabled={remove.isPending} color="inherit">
          {t('cancel')}
        </Button>

        <Button
          onClick={handleDelete}
          disabled={remove.isPending}
          color="error"
          variant="contained"
        >
          {remove.isPending ? t('deleting') : t('delete')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
