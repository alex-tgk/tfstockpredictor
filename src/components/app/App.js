import React from 'react';
import Header from '../header/header';
import { StoreProvider } from '../../contexts/StoreProvider/StoreProvider';
import { useObserver } from 'mobx-react-lite';
import CreateGlobalStore from '../../models/CreateGlobalStore';
import Container from '@material-ui/core/Container';
import CurrentPage from '../pages/CurrentPage';

export default function App() {
  return useObserver(() => (
    <StoreProvider store={() => CreateGlobalStore()}>
      <Header
        style={{
          marginBottom: '25px',
          zIndex: 0,
        }}
      />
      <Container fixed>
        <CurrentPage />
      </Container>
    </StoreProvider>
  ));
}
