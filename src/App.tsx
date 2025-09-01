import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Clients from './pages/Clients';
import Pets from './pages/Pets';
import Appointments from './pages/Appointments';
import Admin from './pages/Admin';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            PetCare
          </Typography>
          <Button color="inherit" href="/">Inicio</Button>
          <Button color="inherit" href="/clients">Clientes</Button>
          <Button color="inherit" href="/pets">Mascotas</Button>
          <Button color="inherit" href="/appointments">Citas</Button>
          <Button color="inherit" href="/admin">Administración</Button>
        </Toolbar>
      </AppBar>
      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/pets" element={<Pets />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;
