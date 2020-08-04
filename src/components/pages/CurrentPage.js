import React from 'react';
import MainPage from './MainPage';
import { Pages } from '../../modules/CreateGlobalStore';
import { useStoreContext } from '../../contexts/StoreProvider/useStoreContext';
import { useObserver } from 'mobx-react-lite';
import DataPage from './DataPage';
import TrainingPage from './TrainingPage';

const PageComponents = {
  [Pages.Home]: <MainPage />,
  [Pages.Training]: <TrainingPage />,
  [Pages.Data]: <DataPage />,
};

const PageComponent = ({ currentPage }) => {
  return PageComponents[currentPage];
};

export default function CurrentPage() {
  const state = useStoreContext();
  if (!state.currentPage) {
    const sessionValue = sessionStorage.getItem('currentPage');
    if (sessionValue) {
      state.currentPage = sessionValue;
    } else {
      state.setPage(Pages.Home);
    }
  }
  return useObserver(() => (
    <PageComponent currentPage={state.currentPage} />
  ));
}
