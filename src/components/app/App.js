import React from 'react';
import Header from '../header/header';
import { StoreProvider } from '../../contexts/StoreProvider/StoreProvider';
import { useObserver } from 'mobx-react-lite';
import CreateGlobalStore from '../../modules/CreateGlobalStore';
import Container from '@material-ui/core/Container';
import CurrentPage from '../pages/CurrentPage';
import CssBaseline from '@material-ui/core/CssBaseline';
import { green, pink } from '@material-ui/core/colors';
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles';

export default function App() {
  const theme = createMuiTheme({
    palette: {
      primary: green,
      secondary: pink,
      type: 'dark',
    },
  });
  return useObserver(() => (
    <StoreProvider store={() => CreateGlobalStore()}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Header
          style={{
            marginBottom: '25px',
            zIndex: 0,
          }}
        />
        <Container
          component={'main'}
          fixed
        >
          <CurrentPage />
        </Container>
      </ThemeProvider>
    </StoreProvider>
  ));
}
