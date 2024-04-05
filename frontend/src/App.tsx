import { createBrowserRouter, RouterProvider, } from 'react-router-dom';
import { CssBaseline } from '@mui/material';

import './global.styles.scss';
import { routes } from 'src/routes';
import { useAppSelector } from 'src/hooks/useReduxHook';

function App() {
  const isLoggedIn = useAppSelector((state) => state.session.isLoggedIn);
  const content = createBrowserRouter(routes(isLoggedIn));

  return (
    <>
      <CssBaseline />
      <RouterProvider router={content} />
    </>
  );
}

export default App;
