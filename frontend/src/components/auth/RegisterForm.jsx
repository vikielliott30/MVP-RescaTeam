import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { validateEmail, validatePassword } from '../../utils/validators';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

const RegisterForm = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [backendError, setBackendError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (data) => {
    setBackendError('');

    const userPayload = {
      name: data.nombre,
      surname: data.apellido,
      dni: parseInt(data.dni, 10),
      email: data.email,
      password: data.password,
      phone: data.telefono,
      type: false,
      suspended: false
    };

    const result = await registerUser(userPayload);

    if (result.success) {
      const redirectUrl = localStorage.getItem('redirectAfterLogin');
      if (redirectUrl) {
        localStorage.removeItem('redirectAfterLogin');
        setTimeout(() => navigate(redirectUrl), 500);
      } else {
        setTimeout(() => navigate('/'), 500);
      }
    } else {
      setBackendError(result.message || 'Error al registrarse');
    }
  };

  return (
    <Box maxWidth={640} mx="auto" p={4} bgcolor="background.paper" borderRadius={2} boxShadow={3}>
      <h2 className="text-2xl font-bold mb-6 text-center">Registrarse</h2>

      {backendError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {backendError}
        </Alert>
      )}

      <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ display: 'grid', gap: 2 }}>
        <TextField
          label="Nombre"
          fullWidth
          {...register('nombre', { required: 'El nombre es obligatorio' })}
          error={!!errors.nombre}
          helperText={errors.nombre?.message}
        />

        <TextField
          label="Apellido"
          fullWidth
          {...register('apellido', { required: 'El apellido es obligatorio' })}
          error={!!errors.apellido}
          helperText={errors.apellido?.message}
        />

        <TextField
          label="DNI"
          fullWidth
          {...register('dni', {
            required: 'El DNI es obligatorio',
            validate: (v) => (!isNaN(parseInt(v, 10)) ? true : 'DNI inválido')
          })}
          error={!!errors.dni}
          helperText={errors.dni?.message}
        />

        <TextField
          label="Correo electrónico"
          type="email"
          fullWidth
          {...register('email', {
            required: 'El correo es obligatorio',
            validate: (v) => (validateEmail(v) ? true : 'Formato de correo inválido')
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Contraseña"
          type="password"
          fullWidth
          {...register('password', {
            required: 'La contraseña es obligatoria',
            validate: (v) => {
              const msg = validatePassword(v);
              return msg ? msg : true;
            }
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <TextField
          label="Teléfono"
          fullWidth
          {...register('telefono', { required: 'El teléfono es obligatorio' })}
          error={!!errors.telefono}
          helperText={errors.telefono?.message}
        />

        <Button type="submit" variant="contained" color="primary" fullWidth disabled={isSubmitting}>
          Registrarse
        </Button>
      </Box>
    </Box>
  );
};

export default RegisterForm;
