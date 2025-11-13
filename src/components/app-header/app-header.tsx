import { FC } from 'react';
import { AppHeaderUI } from '@ui';
import { userSelector } from '../../services/slices/auth-slice';
import { useSelector, useDispatch } from '../../services/store';

export const AppHeader: FC = () => {
  const user = useSelector(userSelector);
  return <AppHeaderUI userName={user?.name || ''} />;
};
