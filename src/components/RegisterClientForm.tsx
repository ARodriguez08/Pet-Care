import React, { useState } from 'react';
import { UserService } from '../modules/users/UserService';
import { TextField, Button, Box } from '@mui/material';

const RegisterClientForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
    await UserService.registerUser({ id: '', name, email });
    alert('Cliente registrado exitosamente');
  };

  return (
    <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      <TextField label="Nombre" value={name} onChange={(e) => setName(e.target.value)} fullWidth margin="normal" />
      <TextField label="Correo Electrónico" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth margin="normal" />
      <Button type="submit" variant="contained" color="primary">Registrar Cliente</Button>
    </Box>
  );
};

export default RegisterClientForm;
