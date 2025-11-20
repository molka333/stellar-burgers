import { FC, SyntheticEvent, useState } from 'react';
import { LoginUI } from '@ui-pages';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  loginUser,
  authErrorSelector,
  userSelector,
  authLoadingSelector
} from '../../services/slices/auth-slice';
import { useDispatch, useSelector } from '../../services/store';
import React, { useEffect } from 'react';

export const Login: FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const user = useSelector(userSelector);
  const loading = useSelector(authLoadingSelector);
  const authError = useSelector(authErrorSelector) || '';

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
    if (!authError) {
      navigate(from);
    }
  };

  useEffect(() => {
    if (user && !loading) {
      navigate(from, { replace: true });
    }
  }, [user, loading, navigate, from]);

  return (
    <LoginUI
      errorText={authError}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
      from={from}
    />
  );
};
