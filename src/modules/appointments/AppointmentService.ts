// Servicio para manejar la lógica de citas
interface Appointment {
  id: string;
  date: string;
  clientId: string;
}

export const AppointmentService = {
  createAppointment: async (appointmentData: Appointment) => {
    // Lógica para crear una cita
    return appointmentData;
  },
  getAppointments: async (): Promise<Appointment[]> => {
    // Lógica para obtener citas
    return [];
  },
};
