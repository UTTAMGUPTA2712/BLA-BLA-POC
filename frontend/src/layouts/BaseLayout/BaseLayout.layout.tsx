/* eslint-disable no-undef */
import { FC, ReactNode, useEffect } from 'react';
import { Alert, Box, Snackbar, Stack } from '@mui/material';
import { Outlet } from 'react-router-dom';

import './BaseLayout.styles.scss';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { clearError } from 'src/store/session';

interface BaseLayoutProps {
  children?: ReactNode;
}

export const BaseLayout: FC<BaseLayoutProps> = () => {
  const error = useAppSelector((state) => state.session.error);
  console.log('error: ', error);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (error) {
      setTimeout(() => {
        dispatch(clearError());
      }, 3000)
    }
  }, [error])
  return (
    <>
      <Box id="base-container">
        <Outlet />
      </Box>
      <Snackbar

        open={(Boolean(error))}
        autoHideDuration={3000}
      >
        <Alert
          severity="error"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {error}
        </Alert>
      </Snackbar>
    </>
  )
};
