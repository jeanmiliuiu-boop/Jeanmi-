import './App.css';
import { RouterProvider } from 'react-router-dom';
import router from './router';
import {
  AntdThemeProvider,
  I18nextProvider,
  ModalDialogProvider,
  StoreProvider,
} from './providers';


function App() {


  return (
    <StoreProvider>
      <AntdThemeProvider>
        <ModalDialogProvider>
        
          <I18nextProvider>
            <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />
          </I18nextProvider>
         
        </ModalDialogProvider>
      </AntdThemeProvider>
    </StoreProvider>
  );
}

export default App;
