import * as React from 'react';
import Box from '@mui/material/Box';
// Importamos la imagen (Webpack se encarga de la ruta)
import logoImg from '../images/supercode-logo1.png'; 

export default function Sitemark() {
  return (
    <Box
      component="img"
      src={logoImg}
      alt="SuperCODE Logo"
      sx={{
        height: 35, // Ajusta la altura para que encaje en el Navbar
        width: 'auto',
        mr: 2,
        display: 'flex',
        cursor: 'pointer',
        // Efecto opcional al pasar el mouse
        '&:hover': {
          opacity: 0.8,
        },
      }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    />
  );
}