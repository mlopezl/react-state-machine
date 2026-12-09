import React from 'react';
import { useMachine } from '@xstate/react';
import { Nav } from '../Components/Nav';
import { StepsLayout } from './StepsLayout';
import bookingMachine from '../machines/BookingMachine';
import './BaseLayout.css';
import { useEffect } from 'react';

const BaseLayout = () => {
  const [state, send] = useMachine(bookingMachine);

  useEffect(() => {
    console.log('Estado actual:', state.value);
    console.log('Contexto actual:', state.context);
  }, [state]);
  return (
    <div className='BaseLayout'>
      <Nav state={state} send={send}/>
      <StepsLayout state={state} send={send}/>
    </div>
  );
}

export default BaseLayout;