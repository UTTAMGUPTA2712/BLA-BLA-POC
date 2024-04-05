/* eslint-disable react/jsx-indent */
import { useState } from 'react';
import { Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { FormComponent } from '../../components';
import { SignupForm } from '../../libs';
import { useAppDispatch } from '../../hooks';
import { SignUpService } from '../../store/session/session.api';

const Signup = () => {
    const [form, setForm] = useState<undefined | KeyValueObjectType>(undefined);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const HandleSignup = async (dataObj: KeyValueObjectType) => {
        console.log('Function not implementated');
        setForm(dataObj);
        console.log('dataObj: ', dataObj);
        dispatch(SignUpService(dataObj));
    };

    return (
        <Stack width={350} alignItems="center" sx={{ border: '1px solid black', borderRadius: '10px', padding: '1rem' }} gap={2}>
            <Typography>Sign up</Typography>
            <FormComponent FormData={form} FormField={SignupForm} SetFormData={HandleSignup} SubmitButtonText="Login" />
            <Typography variant="body2">
                Already have an account?
                <Typography component="span" style={{ color: 'blue' }} onClick={() => navigate('/login')}>Login Here</Typography>
            </Typography>

        </Stack>
    );
};

export default Signup;
