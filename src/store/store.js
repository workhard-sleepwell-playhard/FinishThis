
import { createStore, applyMiddleware } from 'redux';
import { rootReducer } from './root-reducer';
import {thunk} from 'redux-thunk';

// Create the store
export const store = createStore(
    rootReducer,
    applyMiddleware(thunk)
);