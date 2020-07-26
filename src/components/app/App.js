import React, { useEffect, useRef } from 'react';
import Header from '../header/header';
import { StoreProvider } from '../../contexts/StoreProvider/StoreProvider';
import { useObserver } from 'mobx-react-lite';
import CreateGlobalStore, { Pages } from '../../models/CreateGlobalStore';
import MainPage from '../pages/MainPage';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import Container from '@material-ui/core/Container';

/*
const PageComponents = {
  [Pages.Home]: ,
};

const CurrentPage = () => {
  const state = useStoreContext();
  return PageComponents[state.currentPage];
};
*/

export default function App() {
  return useObserver(() => (
    <StoreProvider store={() => CreateGlobalStore()}>
      <Header
        style={{
          marginBottom: '25px',
        }}
      />
      <Container fixed>
        <MainPage />
      </Container>
    </StoreProvider>
  ));
}
