import React from 'react';
import { Outlet } from 'react-router';
import RouterLink from './RouterLink';

export default function Layout({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <h1>Where Was I?</h1>
      <RouterLink to="/map">Go to Map</RouterLink>
      {children}
      <Outlet />
    </>
  );
}
