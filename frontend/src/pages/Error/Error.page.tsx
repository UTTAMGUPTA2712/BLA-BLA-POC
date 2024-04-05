import { Stack, Typography } from '@mui/material';

import './Error.styles.scss';

export default function Error() {
  return (
    <Stack direction="column" justifyContent="center" alignItems="center" sx={{ width: '100vw', height: '100vh', background: '#F5F5F5' }}>
      <Stack className="errorBox" direction="row" alignItems="center">
        <Typography className="errorCode">404</Typography>
        <Typography className="errorDescription">
          This page could not be found
        </Typography>
      </Stack>
    </Stack>
  );
}
