import { Routes, Route } from 'react-router-dom'

import Navigation from './routes/navigation/navigation.components';
import Profile from './routes/profile/profile.component';
import Settings from './routes/settings/settings.component';
import Task from './routes/task/task.components'
import Login from './components/auth/auth.container';

import './App.css'


function App() {
  
  return (
    <Routes>
      <Route path='/' element= {<Navigation/>}>
        <Route path='tasks' element = {<Task/>}/>
        <Route path='profile' element = {<Profile/>}/> 
        <Route path='settings' element = {<Settings/>}/> 
      </Route>
        <Route path='login' element = {<Login/>}/>
    </Routes>
  )
}

export default App
