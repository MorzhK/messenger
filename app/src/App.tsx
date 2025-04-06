
import './App.css'
import Messenger from "./components/Messenger/Messenger.tsx";
import {Provider} from "react-redux";
import store from "./app/store.ts";

function App() {

  return (
      <Provider store={store}>

          <Messenger/>
      </Provider>

  )
}

export default App
