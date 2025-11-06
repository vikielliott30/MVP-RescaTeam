import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {
    const credentials = { email: data.email, password: data.password };
    const result = await login(credentials);

    if (result.success) {
      const redirectPath = localStorage.getItem('redirectAfterLogin');
      if (redirectPath) {
        localStorage.removeItem('redirectAfterLogin');
        navigate(redirectPath);
      } else {
        navigate('/');
      }
    } else {
      // show error using alert
      // store error temporarily in sessionStorage to display after render if needed
      sessionStorage.setItem('loginError', result.message || 'Credenciales inválidas');
      // Force a re-render by navigating to same page (simple approach) or we could use state.
      navigate('/login');
    }
  };

  // Read any existing error from sessionStorage (set on failed login)
  const loginError = typeof window !== 'undefined' ? sessionStorage.getItem('loginError') : null;
  if (loginError) {
    sessionStorage.removeItem('loginError');
  }

  return (
    <Box maxWidth={480} mx="auto" p={4} bgcolor="background.paper" borderRadius={2} boxShadow={3}>
      <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>
      {loginError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {loginError}
        </Alert>
      )}
      <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ display: 'grid', gap: 2 }}>
        <TextField
          label="Correo electrónico"
          type="email"
          variant="outlined"
          fullWidth
          {...register('email', { required: 'El correo es obligatorio' })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Contraseña"
          type="password"
          variant="outlined"
          fullWidth
          {...register('password', { required: 'La contraseña es obligatoria' })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button type="submit" variant="contained" color="primary" fullWidth disabled={isSubmitting}>
          Ingresar
        </Button>

        <Box textAlign="center">
          <Link to="/forgot-password" className="text-blue-600 hover:underline">
            ¿Olvidaste tu contraseña?
          </Link>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginForm;
