import React from 'react';
import { useLocalStore } from 'mobx-react-lite';
import { storeContext } from './useStoreContext';

export const StoreProvider = ({
  store,
  children,
}) => {
  const storeInstance = useLocalStore(store);
  return <storeContext.Provider value={storeInstance}>{children}</storeContext.Provider>;
};
