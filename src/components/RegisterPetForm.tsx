import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

const RegisterPetForm: React.FC = () => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');

  const handleSubmit = async () => {
    alert(`Mascota registrada: ${name}, ${species}, ${breed}`);
  };

  return (
    <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      <TextField label="Nombre" value={name} onChange={(e) => setName(e.target.value)} fullWidth margin="normal" />
      <TextField label="Especie" value={species} onChange={(e) => setSpecies(e.target.value)} fullWidth margin="normal" />
      <TextField label="Raza" value={breed} onChange={(e) => setBreed(e.target.value)} fullWidth margin="normal" />
      <Button type="submit" variant="contained" color="primary">Registrar Mascota</Button>
    </Box>
  );
};

export default RegisterPetForm;
