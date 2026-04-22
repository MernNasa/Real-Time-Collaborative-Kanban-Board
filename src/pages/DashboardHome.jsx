import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Avatar,
    AvatarGroup,
    Button,
    IconButton,
    Paper,
    Grid,
    CssBaseline,
    Container,
    Dialog,
    DialogTitle,
    DialogContent,
    TextField,
    DialogActions
} from '@mui/material';

import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import WebOutlinedIcon from '@mui/icons-material/WebOutlined';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { Outlet, useNavigate ,Link} from 'react-router-dom';
import { toast } from 'react-toastify';
import { createDocument, fetchDocument, updateDocument, deleteDocument } from '../FireBaseCRUD';

export default function DashboardHome() {
    const token = localStorage.getItem("jwt_token");
    const username = token.split('.')[1];
    const navigate = useNavigate();

    const [data, setData] = useState({ id: "", title: "" });
    const [open, setOpen] = useState(false);
    const [workspaces, setWorkspaces] = useState([]);
    const [editingBoardId, setEditingBoardId] = useState(null);

    useEffect(() => {
        async function getBoards() {
            const boards = await fetchDocument("workspaces");
            setWorkspaces(boards);
        }
        getBoards();
    }, []);

    function logout() {
        localStorage.removeItem("jwt_token");
        navigate("/");
        toast.success("Successfully Logged out", { position: "top-center" });
    }

    function handleClose() {
        setOpen(false);
        setEditingBoardId(null);
        setData({ id: "", title: "" });
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    }

    function createNewBoard() {
        setData({ id: "", title: "" });
        setOpen(true);
    }

    function editBoard(board) {
        setData({ id: board.id, title: board.title });
        setEditingBoardId(board.id);
        setOpen(true);
    }

    async function handleSubmit() {
        if (!data.id || !data.title) {
            toast.error("Please fill both fields", { position: "top-center" });
            return;
        }

        try {
            if (editingBoardId) {
                await updateDocument("workspaces", editingBoardId, data);
                setWorkspaces(prev => prev.map(b => b.id === editingBoardId ? { ...b, ...data } : b));
                toast.success("Board Updated Successfully", { position: "top-center" });
            } else {
                const docId = await createDocument("workspaces", data);
                setWorkspaces(prev => [...prev, { ...data, id: docId }]);
                toast.success("Board Created Successfully", { position: "top-center" });
            }
            handleClose();
        } catch (error) {
            console.error(error);
            toast.error("Failed to save board", { position: "top-center" });
        }
    }

    async function handleDelete(boardId) {
        try {
            console.log("Deleting board with id:", boardId);
            await deleteDocument("workspaces", boardId);
            setWorkspaces(prev => prev.filter(b => b.id !== boardId));
            toast.success("Board Deleted Successfully", { position: "top-center" });
        } catch (error) {
            console.error("Failed to delete board:", error);
            toast.error("Failed to delete board", { position: "top-center" });
        }
    }

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
            <CssBaseline />

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72, px: 4, bgcolor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 32, height: 32, bgcolor: '#2563eb', borderRadius: 1.5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '14px', letterSpacing: 1 }}>|||</Typography>
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.25rem' }}>
                        TaskFlow
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: '#2563eb' }}>
                        {username.charAt(0).toUpperCase()}
                    </Avatar>
                    <Button
                        variant="outlined"
                        startIcon={<LogoutOutlinedIcon fontSize="small" />}
                        sx={{
                            textTransform: 'none',
                            color: '#0f172a',
                            borderColor: '#e2e8f0',
                            borderRadius: 2,
                            fontWeight: 600,
                            px: 2,
                            '&:hover': { borderColor: '#cbd5e1', bgcolor: '#f8fafc' }
                        }}
                        onClick={logout}
                    >
                        Logout
                    </Button>
                </Box>
            </Box>

            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Box sx={{ mb: 5 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#0f172a', mb: 1 }}>
                        Your Workspaces
                    </Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '1rem' }}>
                        Select a board to start collaborating or create a new one.
                    </Typography>
                </Box>

                <Grid
                    container
                    spacing={4}
                    sx={{ justifyContent: 'center' }}
                >
                    {workspaces.map((board) => (
                       <Link to="/dashboard/task">
                        <Grid
                            item
                            key={board.id}
                            sx={{
                                flexBasis: '220px',
                                flexGrow: 1,
                                maxWidth: '260px',
                            }}
                        >
                            <Paper
                                elevation={2}
                                sx={{
                                    p: 3,
                                    aspectRatio: '1 / 1',
                                    borderRadius: 3,
                                    border: '1px solid #e2e8f0',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease-in-out',
                                    '&:hover': {
                                        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                                        borderColor: '#94a3b8',
                                        transform: 'translateY(-4px)'
                                    }
                                }}
                            >
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box sx={{ width: 48, height: 48, bgcolor: '#eff6ff', borderRadius: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        <WebOutlinedIcon sx={{ color: '#2563eb', fontSize: 30 }} />
                                    </Box>
                                    <Box>
                                        <IconButton size="small" color="primary" onClick={() => editBoard(board)} aria-label="Edit board">
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" color="error" onClick={() => handleDelete(board.id)} aria-label="Delete board">
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                </Box>

                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.2rem', wordBreak: 'break-word' }}>
                                        {board.title}
                                    </Typography>
                                </Box>

                                <Box>
                                    <AvatarGroup
                                        max={4}
                                        sx={{
                                            justifyContent: 'flex-end',
                                            '& .MuiAvatar-root': {
                                                width: 28,
                                                height: 28,
                                                fontSize: '0.75rem',
                                                border: '2px solid white',
                                                color: '#475569',
                                                bgcolor: '#f1f5f9'
                                            }
                                        }}
                                    >
                                        {board.avatars?.map((avatarUrl, index) => (
                                            <Avatar key={index} src={avatarUrl} />
                                        ))}
                                    </AvatarGroup>
                                </Box>
                            </Paper>
                        </Grid>
                       </Link>
                    ))}

                    <Grid
                        item
                        sx={{
                            flexBasis: '220px',
                            flexGrow: 1,
                            maxWidth: '260px',
                        }}
                    >
                        <Box
                            onClick={createNewBoard}
                            sx={{
                                p: 3,
                                aspectRatio: '1 / 1',
                                borderRadius: 3,
                                border: '2px dashed #cbd5e1',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    bgcolor: '#f8fafc',
                                    borderColor: '#94a3b8',
                                    transform: 'translateY(-4px)'
                                }
                            }}
                        >
                            <Box sx={{
                                width: 56,
                                height: 56,
                                bgcolor: '#eff6ff',
                                borderRadius: '50%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                mb: 2,
                                fontSize: 32,
                                color: '#2563eb'
                            }}>
                                <AddIcon fontSize="large" />
                            </Box>
                            <Typography sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.15rem', textAlign: 'center' }}>
                                Create New Board
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{editingBoardId ? "Update Board" : "Create New Board"}</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Board ID"
                        name="id"
                        value={data.id}
                        onChange={handleChange}
                        fullWidth
                    />
                    <TextField
                        margin="dense"
                        label="Board Title"
                        name="title"
                        value={data.title}
                        onChange={handleChange}
                        fullWidth
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleSubmit} variant="contained">
                        {editingBoardId ? "Update" : "Create"}
                    </Button>
                </DialogActions>
            </Dialog>

            <Outlet />
        </Box>
    );
}