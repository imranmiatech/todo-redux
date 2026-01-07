import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Navbar from './components/Navbar'
import TodoList from './components/TodoList'
import { Provider } from 'react-redux'
import store from './redux/store'

function App() {


  return (
    <Provider store={store}>
     <Navbar/>
     <div className='flex flex-col w-full max-w-[600px] justify-center items-center mt-40'>
     <Header />
     <TodoList />
     <Footer />
     </div>
    
    </Provider>
  )
}

export default App
