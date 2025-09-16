import { useLocation } from 'react-router-dom';

export const useRouteTracking = () => {
  const location = useLocation();
  
  const isActiveRoute = (path) => {
    return location.pathname === path;
  };
  
  const getActiveClass = (path) => {
    return isActiveRoute(path) ? 'active' : '';
  };
  
  const getCurrentPath = () => {
    return location.pathname;
  };
  
  return {
    currentPath: location.pathname,
    isActiveRoute,
    getActiveClass,
    getCurrentPath
  };
};