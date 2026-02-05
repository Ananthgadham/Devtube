import { Provider } from 'react-redux';
import './App.css';
import Body from './Components/Body';
import Head from './Components/Head';
import store from './Components/utils/store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainContainer from './Components/MainContainer';
import Watchpage from './Components/Watchpage';
function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Body />,
      children: [
        { path: "/", element: <MainContainer /> },
        { path: "/watch", element: <Watchpage /> },
      ],
    },
  ]);  
  return (
     <Provider store={store}>
    <div className="App">
        <Head/>
        <RouterProvider router={appRouter}/>
    </div>
    </Provider>
  );
}

export default App;
