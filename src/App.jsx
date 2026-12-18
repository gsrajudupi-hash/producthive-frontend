import './App.css'
import reactLogo from './assets/react.svg';

import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'

import { library } from '@fortawesome/fontawesome-svg-core';

import { faTrash,faEdit,faPhone,faList,faHome,faSignIn,faSignOut,faCameraRetro,faBomb,
  faCoffee,faPeopleGroup,faSearch, faCirclePlus,
    faPenToSquare,
    faTag,
    faCopyright,
    faGlobe,
    faIndianRupeeSign,
    faFloppyDisk,
    faCheck,
    faXmark,
    faShieldHalved } from '@fortawesome/free-solid-svg-icons';

import ProductsList from './components/ProductsList';
import NavBar from './components/NavBar';
import ProductForm from './components/ProductForm';
import ViewProduct from './components/ViewProduct';
import ProductSearch from './components/ProductSearch';
import DealerList from './components/DealerList';
import UserRegistration from './components/UserRegistration';
import Login from './components/Login';
import Home from './components/Home';
import Aboutus from './components/Aboutus';

library.add(faTrash,faEdit,faPhone,faList,faHome,faSignIn,faSignOut,faCameraRetro,faBomb,
  faCoffee,faPeopleGroup,faSearch, faCirclePlus,
    faPenToSquare,
    faTag,
    faCopyright,
    faGlobe,
    faIndianRupeeSign,
    faFloppyDisk,
    faCheck,
    faXmark,
    faShieldHalved);

function App() {
 

  return (
    <div className="App">
      <header className="App-header">
        <img src={reactLogo} className="App-logo" alt="logo" />
        <h1 className='myh'>PRODUCT HIVE</h1>
      </header>

    
      <section>
        <div style={{ backgroundImage: "url(/images/back.jpeg)",
                    backgroundRepeat: 'no-repeat',
                    backgroundSize:'cover', minHeight:'140vh',minWidth:'70vw'}}> 

          <Router>
            <NavBar></NavBar>
              <Routes>
                  <Route path='/' element={<Home/>}/>
                  <Route path='/products' element={<ProductsList/>}/>
                  <Route path='/new/:id' element={<ProductForm/>}/>
                  <Route path='/view/:id' element={<ViewProduct/>}/>
                  <Route path='/search' element={<ProductSearch/>}/>
                  <Route path='/dealers' element={<DealerList/>}/>

                  <Route path='/register' element={<UserRegistration/>}/> 
                  <Route path='/login' element={<Login/>}/> 
                  <Route path='/aboutus' element={<Aboutus/>}/>
              </Routes>
          </Router>
        </div>            
     </section> 

      <footer className='footer'>
        <p>&copy; All Rights Reserved to LTM Bengaluru</p>
      </footer>  
    </div>            
    
  )
}

export default App
