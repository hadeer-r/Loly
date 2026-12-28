import { useTranslations } from 'next-intl';
import { LogOut } from 'lucide-react';
import { useLogout } from '../../features/Auth/hooks/useLogOut';
import { Button, ButtonLink } from '../ui/Button';

interface AuthActionsProps {
  isAuthenticated: boolean;
}

export default function AuthActions({ isAuthenticated }: AuthActionsProps) {
  const t = useTranslations('Navbar');
  const { mutate, isPending } = useLogout();

  return (
    <div className="hidden md:flex items-center gap-2 justify-end">
      {isAuthenticated ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => mutate()}
          isLoading={isPending}
          loadingText={t('loggingOut')}
          startIcon={<LogOut className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />}
        >
          {t('logout')}
        </Button>
      ) : (
        <>
          <ButtonLink href="/login" variant="ghost" size="sm">
            {t('signIn')}
          </ButtonLink>

          <ButtonLink href="/signup" variant="primary" size="sm">
            {t('signUp')}
          </ButtonLink>
        </>
      )}
    </div>
  );
}
