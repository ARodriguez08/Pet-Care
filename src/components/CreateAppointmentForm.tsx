import React, { useState } from 'react';
import { AppointmentService } from '../modules/appointments/AppointmentService';
import { TextField, Button, Box } from '@mui/material';

const CreateAppointmentForm: React.FC = () => {
  const [date, setDate] = useState('');
  const [clientId, setClientId] = useState('');

  const handleSubmit = async () => {
    await AppointmentService.createAppointment({ id: '', date, clientId });
    alert('Cita creada exitosamente');
  };

  return (
    <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      <TextField label="Fecha" value={date} onChange={(e) => setDate(e.target.value)} fullWidth margin="normal" />
      <TextField label="ID del Cliente" value={clientId} onChange={(e) => setClientId(e.target.value)} fullWidth margin="normal" />
      <Button type="submit" variant="contained" color="primary">Crear Cita</Button>
    </Box>
  );
};

export default CreateAppointmentForm;
