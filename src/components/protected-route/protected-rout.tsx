import { useSelector, useDispatch } from '../../services/store';
import {
  isAuthSelector,
  userSelector,
  authLoadingSelector,
  checkUserAuth
} from '../../services/slices/auth-slice';
import { Navigate, useLocation } from 'react-router';
import { Preloader } from '@ui';
import { FC, useEffect } from 'react';

type ProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: React.ReactElement;
};

export const ProtectedRoute: FC<ProtectedRouteProps> = ({
  onlyUnAuth = false,
  children
}) => {
  const dispatch = useDispatch();
  const isAuth = useSelector(isAuthSelector);
  const user = useSelector(userSelector);
  const loading = useSelector(authLoadingSelector);
  const location = useLocation();

  useEffect(() => {
    dispatch(checkUserAuth());
  }, [dispatch]);

  console.log(user, onlyUnAuth);

  if (loading) {
    return <Preloader />;
  }

  if (!onlyUnAuth && !user) {
    return <Navigate replace to='/login' state={{ from: location }} />;
  }

  if (onlyUnAuth && user) {
    return <Navigate replace to={'/'} />;
  }

  return children;
};
