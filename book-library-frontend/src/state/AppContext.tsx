import React, { createContext, useReducer } from "react";
import { appReducer, initialState } from "./appReducer";
import { AppAction, AppState } from "./appTypes";

type AppContextType = {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
};

export const AppContext = createContext<AppContextType>(
  {} as AppContextType
);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState
  );

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
