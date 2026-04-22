import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchDocument } from '../FireBaseCRUD';
import { toast } from 'react-toastify';
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Stack,
  CssBaseline
} from '@mui/material';

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate();

  function handleChange(e) {
    setUser((prev) => {
      return {
        ...prev,
        [e.target.name]: e.target.value
      }
    })
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user.email || !user.password) {
      return alert("Please fill in all fields");
    }

    try {
      const users = await fetchDocument("users");
      const matchedUser = users.find((u) => u.email === user.email && u.password === user.password)

      if (matchedUser) {
        const token = `asbfbasqewertyuiof.${matchedUser.name}.${matchedUser.id}`;
        localStorage.setItem("jwt_token",token);
        toast.success("Login successful ✅", { position: 'top-center' });
        setUser({
          email: "",
          password: ""
        });

        navigate("/dashboard");

      } else {
        toast.error("Invalid email or password ❌", { position: 'top-center' });
      }
    } catch (error) {
      console.log(error);
    }

  }
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f8fafc',
        p: 2
      }}
    >
      <CssBaseline />

      <Paper
        elevation={0}
        sx={{
          p: { xs: 4, sm: 5 },
          width: '100%',
          maxWidth: 420,
          borderRadius: 3,
          boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.03)',
          bgcolor: '#ffffff'
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 3.5 }}>
          <Box sx={{
            width: 32,
            height: 32,
            bgcolor: '#2563eb',
            borderRadius: 1.2,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            mr: 1.5
          }}>
            <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '14px', letterSpacing: 1 }}>|||</Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem', color: '#0f172a' }}>
            TaskFlow
          </Typography>
        </Box>

        <Typography component="h1" align="center" sx={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', mb: 1 }}>
          Welcome back
        </Typography>
        <Typography align="center" sx={{ fontSize: '0.875rem', color: '#64748b', mb: 4 }}>
          Enter your details to access your boards
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>

            <Box>
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.75, color: '#0f172a' }}>
                Email
              </Typography>
              <TextField
                required
                fullWidth
                id="email"
                placeholder="name@company.com"
                name="email"
                autoComplete="email"
                variant="outlined"
                value={user.email}
                onChange={handleChange}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '& fieldset': { borderColor: '#e2e8f0' },
                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                  },
                  '& .MuiInputBase-input': {
                    py: 1.25,
                    px: 1.5,
                    fontSize: '0.875rem',
                    color: '#334155'
                  }
                }}
              />
            </Box>

            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f172a' }} >
                  Password
                </Typography>
                {/* <Link href="#" underline="hover" sx={{ fontSize: '0.875rem', fontWeight: 500, color: '#2563eb' }}>
                  Forgot?
                </Link> */}
              </Box>
              <TextField
                required
                fullWidth
                name="password"
                type="password"
                id="password"
                placeholder="••••••••"
                autoComplete="current-password"
                variant="outlined"
                value={user.password}
                onChange={handleChange}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    '& fieldset': { borderColor: '#e2e8f0' },
                    '&:hover fieldset': { borderColor: '#cbd5e1' },
                    '&.Mui-focused fieldset': { borderColor: '#2563eb' }
                  },
                  '& .MuiInputBase-input': {
                    py: 1.25,
                    px: 1.5,
                    fontSize: '0.875rem',
                    color: '#334155',
                    letterSpacing: '2px'
                  }
                }}
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disableElevation
              sx={{
                mt: 1,
                py: 1.25,
                borderRadius: 2,
                bgcolor: '#2563eb',
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                '&:hover': { bgcolor: '#1d4ed8' }
              }}
            >
              Sign In
            </Button>
          </Stack>

          <Typography align="center" sx={{ fontSize: '0.875rem', color: '#64748b', mt: 3.5 }}>
            Don't have an account?{' '}
            <Link to="/register">Sign Up</Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  )
}

export default Login