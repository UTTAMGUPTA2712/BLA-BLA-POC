import './Login.styles.scss';

import { Box, IconButton, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CopyAll } from '@mui/icons-material';
import { DialogComponent, FormComponent } from '../../components';
import { LoginForm } from '../../libs';
import { useAppDispatch } from '../../hooks';
import { SignInService } from '../../store/session/session.api';
import { setSession } from '../../store/session';

const Login = () => {
  const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined);
  const navigate = useNavigate();
  // const [snackbar, setSnackBar] = useState<any>(false)
  const [dialog, setDialog] = useState({ open: false, title: '', otp: '' });
  const CloseDialog = () => setDialog((pre) => ({ ...pre, open: false }));
  const dispatch = useAppDispatch();
  const HandleLogin = async (dataObj: KeyValueObjectType) => {
    setForm(dataObj);
    dispatch(SignInService(dataObj));
  };

  return (
    <>
      <Stack width={350} alignItems="center" sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
        <Typography>
          Login
        </Typography>
        <FormComponent FormData={form} FormField={LoginForm} SetFormData={HandleLogin} SubmitButtonText="Login" />
        <Typography variant="body2">
          New Here?
          <Typography component="span" style={{ color: 'blue' }} onClick={() => navigate('/signup')}>Create an account here</Typography>
        </Typography>
      </Stack>
      <DialogComponent open={dialog.open} onClose={CloseDialog} title={dialog.title}>
        <Typography>Enter this OTP on your another device</Typography>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ backgroundColor: 'lightgrey', padding: '8px', borderRadius: '5px' }}>
          <Typography>{dialog.otp}</Typography>
          <IconButton onClick={() => navigator.clipboard.writeText(dialog.otp)}><CopyAll /></IconButton>
        </Stack>
      </DialogComponent>
    </>
  );
};

export default Login;
