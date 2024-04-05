/* eslint-disable react/jsx-indent-props */
/* eslint-disable react/jsx-indent */
import { useState } from 'react';
import { Logout, KeyboardArrowDown, KeyboardArrowUp, AddCircleOutline } from '@mui/icons-material';
import { AppBar, Avatar, Box, Button, Divider, ListItemIcon, Menu, MenuItem, Stack, Toolbar, Typography } from '@mui/material';

import './NavBar.styles.scss';
import { useNavigate } from 'react-router-dom';

interface NavBarComponentProps {
    logout: () => void;
    userDetail: any;
}

export function NavBarComponent(props: NavBarComponentProps) {
    const { logout, userDetail } = props;
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const navigate = useNavigate();
    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <AppBar sx={{ zIndex: 10 }}>
            <Toolbar>
                <Typography component="div" sx={{ flexGrow: 1, fontSize: '18px', fontWeight: 600 }} onClick={() => navigate('/home')}>
                    <Box sx={{ display: { xs: 'none', sm: 'block' } }}>Ride Booking App</Box>
                </Typography>
                <Box>
                    <Button sx={{ color: 'white' }} onClick={() => navigate('/publish-ride')}>
                        <AddCircleOutline />
                        Publish a Ride
                    </Button>
                </Box>
                <Box className="MenuDropdown">
                    <Stack
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                        gap={1}
                        sx={{ cursor: 'pointer' }}
                        onClick={handleMenu}
                    >
                        <Avatar src={userDetail?.photoURL} >
                            {userDetail?.name?.[0].toUpperCase().toUpperCase()}
                        </Avatar>
                        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                            <Stack direction="row" alignItems="center">
                                <Typography variant="body2">
                                    {userDetail?.name}
                                </Typography>
                                {anchorEl
                                    ? <KeyboardArrowUp fontSize="small" />
                                    : <KeyboardArrowDown fontSize="small" />}
                            </Stack>
                        </Box>
                    </Stack>

                    <Menu
                        keepMounted
                        id="menu-appbar"
                        anchorEl={anchorEl}
                        onClose={handleClose}
                        open={Boolean(anchorEl)}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                    >
                        <Stack onClick={() => navigate('/profile')} direction="row" alignItems="center" gap="10px" sx={{ padding: '8px 12px', mb: 1 }}>
                            <Avatar src={userDetail?.photoURL} >
                                {userDetail?.name?.[0].toUpperCase()}
                            </Avatar>
                            <Typography variant="body2">
                                {userDetail?.name}
                            </Typography>
                        </Stack>
                        <Divider />
                        <MenuItem onClick={logout} sx={{ mt: 1 }}>
                            <ListItemIcon>
                                <Logout fontSize="small" sx={{ color: '#424242' }} />
                            </ListItemIcon>
                            <Typography variant="body2">Logout</Typography>
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
