import './App.css';
import { Route,Routes } from 'react-router-dom';
import { DonorProvider } from './context/DonorContext';
// import {ToastCounter} from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'
import LandingPage from './components/LandingPage';
import CreateAccount from './components/CreateAccount';
import DonorForm from './components/DonorForm';
import CommunityForm from './components/CommunityForm';
import JoinComm from './components/JoinComm';
import NewComm from './components/NewComm';
import DonorDashboard from './components/DonorDashboard';
import CommunityDashboard from './components/CommunityDashboard';
import ReceiverForm from './components/ReceiverForm';
import ReceiverDashboard from './components/ReceiverDashboard';
import FoodRequest from './components/FoodRequest';
function App() {
  return (
    <DonorProvider>
      <Routes>
        {/* <ToastCounter position="top-right" autoclose={3000}/> */}
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/create' element={<CreateAccount/>}/>
        <Route path='/donorform' element={<DonorForm/>}/>
        <Route path='/member' element={<CommunityForm/>}/>
        <Route path='/join' element={<JoinComm/>}/>
        <Route path='/new' element={<NewComm/>}/>
        <Route path='/donor' element={<DonorDashboard/>}/>
        <Route path='/dashboard' element={<CommunityDashboard/>}/>
        <Route path='/receiver' element={<ReceiverForm/>}/>
        <Route path='/receiverdashboard' element={<ReceiverDashboard/>}/>
        <Route path='/requestform'element={<FoodRequest/>}/>
      </Routes>
    </DonorProvider>
  );
}

export default App;
