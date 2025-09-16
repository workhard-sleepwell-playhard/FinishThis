import React from 'react';
import { Outlet } from 'react-router-dom';
import { useRouteTracking } from '../../hook/navigation/navigation-selected-path';
import NavigationProgressBar from '../../components/navigation-progess-bar/navigation-progess-bar.component';
import {
  NavContainer,
  NavContent,
  Logo,
  NavLinks,
  NavLink,
  NavButton
} from './navigation.styled.component';

const Navigation = () => {
  const { getActiveClass } = useRouteTracking();

  return (
    <NavContainer>
      <NavContent>
        <Logo>Todo App</Logo>
        
        <NavigationProgressBar />
        <NavLinks>
          <NavLink className={getActiveClass('/')} to ='/'>
            Home
          </NavLink>
          <NavLink className={getActiveClass('/tasks')} to = '/tasks'>
            Tasks
          </NavLink>
          <NavLink className={getActiveClass('/profile')} to = '/profile'>
            Profile
          </NavLink>
          <NavLink className={getActiveClass('/settings')} to = '/settings'>
            Settings
          </NavLink>
        </NavLinks>
      </NavContent>
      <Outlet/>
    </NavContainer>
  );
};

export default Navigation;