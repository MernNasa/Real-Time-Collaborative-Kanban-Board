import React, { useState } from 'react';
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Stack,
  CssBaseline
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { createDocument } from '../FireBaseCRUD';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  })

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
    if (!user.name || !user.email || !user.password) {
      return alert("Please fill in all fields");
      
    }
    console.log(user);
    try {
      const res = await createDocument("users", user);
      console.log(res);
      toast.success("User createad 😆😆");
      setUser({
        name: "",
        email: "",
        password: ""
      })
      navigate("/login")
    } catch (error) {
      console.log(error)
      toast.error("you faild to create an employee 😭😭😭")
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
          Create an account
        </Typography>
        <Typography align="center" sx={{ fontSize: '0.875rem', color: '#64748b', mb: 4 }}>
          Sign up to start managing your boards
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2.5}>

            <Box>
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.75, color: '#0f172a' }}>
                Full Name
              </Typography>
              <TextField
                required
                fullWidth
                id="name"
                placeholder="Jane Doe"
                name="name"
                autoComplete="name"
                variant="outlined"
                value={user.name}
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
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.75, color: '#0f172a' }}>
                Password
              </Typography>
              <TextField
                required
                fullWidth
                name="password"
                type="password"
                id="password"
                placeholder="••••••••"
                autoComplete="new-password"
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

            {/* <Box>
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.75, color: '#0f172a' }}>
                Confirm Password
              </Typography>
              <TextField
                required
                fullWidth
                name="confirmPassword"
                type="password"
                id="confirmPassword"
                placeholder="••••••••"
                autoComplete="new-password"
                variant="outlined"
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
            </Box> */}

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
              Sign Up
            </Button>
          </Stack>

          <Typography align="center" sx={{ fontSize: '0.875rem', color: '#64748b', mt: 3.5 }}>
            Already have an account?{' '}
            <Link to="/login">Sign In</Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  )
}

export default Register