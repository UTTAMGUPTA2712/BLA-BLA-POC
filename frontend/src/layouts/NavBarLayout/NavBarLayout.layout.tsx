/* eslint-disable no-undef */
import { FC, ReactNode, useEffect } from 'react';
import { Alert, Box, Snackbar, Stack } from '@mui/material';
import { Outlet } from 'react-router-dom';

import './NavBarLayout.styles.scss';
import { NavBarComponent } from 'src/components';
import { useAppDispatch, useAppSelector } from 'src/hooks';
import { SignOutService } from 'src/store/session/session.api';
import { clearMessage } from 'src/store/ride';

interface NavBarLayoutProps {
  children?: ReactNode;
}

export const NavBarLayout: FC<NavBarLayoutProps> = () => {
  const message = useAppSelector((state) => state.ride.message);
  const userDetail = useAppSelector((state) => state.session.user?.user);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (message) {
      setTimeout(() => {
        dispatch(clearMessage());
      }, 3000)
    }
  }, [message])
  return (
    <Stack id="base-container">
      <Box id="nav-bar">
        <NavBarComponent logout={() => dispatch(SignOutService())} userDetail={userDetail} />
      </Box>
      <Box id="base-content">
        <Outlet />
      </Box>
      <Snackbar

        open={(Boolean(message))}
        autoHideDuration={3000}
      >
        <Alert
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {message}
        </Alert>
      </Snackbar>
    </Stack>
  );
};
