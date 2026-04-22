import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import {
  Box,
  Typography,
  Avatar,
  AvatarGroup,
  Button,
  IconButton,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline
} from '@mui/material';

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ViewKanbanOutlinedIcon from '@mui/icons-material/ViewKanbanOutlined';
import AddIcon from '@mui/icons-material/Add';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { Link } from 'react-router-dom';


const initialBoardData = [
  {
    id: 'list-1',
    title: 'To Do',
    count: 2,
    tasks: [
      { id: 't1', tag: 'Design', tagColor: '#0ea5e9', title: 'Create wireframes for landing page and about page', date: 'Oct 12', attachments: 3, avatar: 'https://i.pravatar.cc/150?img=1',taskStatus: "pending" },
      { id: 't2', tag: 'Copywriting', tagColor: '#2563eb', title: 'Draft new headline copy for hero section', date: 'Oct 14', attachments: 0, avatar: 'https://i.pravatar.cc/150?img=2',taskStatus: "pending" }
    ]
  },
  {
    id: 'list-2',
    title: 'In Progress',
    count: 2,
    tasks: [
      { id: 't3', tag: 'Development', tagColor: '#2563eb', title: 'Setup Next.js project structure and repository', date: 'Today', comments: 2, avatar: 'https://i.pravatar.cc/150?img=3',taskStatus: "progress" },
      { id: 't4', tag: 'Design', tagColor: '#0ea5e9', title: 'Update typography system and color tokens', date: 'Oct 15', avatar: 'https://i.pravatar.cc/150?img=4',taskStatus: "progress" }
    ]
  },
  {
    id: 'list-3',
    title: 'Done',
    count: 1,
    tasks: [
      { id: 't5', tag: 'Planning', tagColor: '#e2e8f0', title: 'Kickoff meeting with stakeholders', taskStatus: "done", avatar: 'https://i.pravatar.cc/150?img=5' }
    ]
  }
];

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [selectedBoardId, setSelectedBoardId] = useState(null);

  useEffect(() => {
    async function fetchBoards() {
      const fetchedBoards = [
        { id: 'board-1', title: 'Website Redesign' },
        { id: 'board-2', title: 'Marketing Campaign' },
        { id: 'board-3', title: 'Q3 Product Roadmap' },
      ];
      setBoards(fetchedBoards);
      if (fetchedBoards.length) setSelectedBoardId(fetchedBoards[0].id);
    }
    fetchBoards();
  }, []);

  const [columns, setColumns] = useState(initialBoardData);

  const onDragEnd = (result) => {
    if (!result.destination) return; 
    const { source, destination } = result;
      console.log(destination)
    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns.find(col => col.id === source.droppableId);
      const destColumn = columns.find(col => col.id === destination.droppableId);
      const sourceItems = [...sourceColumn.tasks];
      const destItems = [...destColumn.tasks];
      
      const [removed] = sourceItems.splice(source.index, 1);
      console.log(removed)
      destItems.splice(destination.index, 0, {...removed,taskStatus:destination.droppableId==="list-3"?'done':destination.droppableId==="list-2"?'progress':'pending'});

        setColumns(columns.map(col => {
          if (col.id === source.droppableId) return { ...col, tasks: sourceItems, count: sourceItems.length };
          if (col.id === destination.droppableId) return { ...col, tasks: destItems, count: destItems.length };
          return col;
        }));
    } else {  
      const column = columns.find(col => col.id === source.droppableId);
      const copiedItems = [...column.tasks];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);

      setColumns(columns.map(col => {
        if (col.id === source.droppableId) return { ...col, tasks: copiedItems };
        return col;
      }));
    }
  };

  const handleAddTask = (listId) => {
    const title = window.prompt("Enter task title:");
    if (!title) return;

    const newTask = {
      id: `task-${Date.now()}`,
      tag: 'New Task',
      tagColor: '#8b5cf6',
      title,
      date: 'Today',
      attachments: 0,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
    };

    setColumns(columns.map(col => {
      if (col.id === listId) {
        return {
          ...col,
          tasks: [...col.tasks, newTask],
          count: col.tasks.length + 1
        };
      }
      return col;
    }));
  };

  const handleAddList = () => {
    const title = window.prompt("Enter new list title (e.g., Backlog):");
    if (!title) return;

    const newList = {
      id: `list-${Date.now()}`,
      title,
      count: 0,
      tasks: []
    };

    setColumns([...columns, newList]);
  };

  function createNewBoard() {
    alert('Create New Board clicked! Implement Firestore logic here.');
  }

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#ffffff' }}>
      <CssBaseline />

      <Box sx={{ width: 260, borderRight: '1px solid #e2e8f0', bgcolor: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ width: 32, height: 32, bgcolor: '#2563eb', borderRadius: 1.5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '12px', letterSpacing: 1 }}>|||</Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '1.2rem' }}>TaskFlow</Typography>
        </Box>

        <List sx={{ px: 2 }}>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', mb: 1, mt: 2, px: 2 }}>DASHBOARDS</Typography>
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton sx={{ borderRadius: 2 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>
                <DashboardOutlinedIcon sx={{ fontSize: 20, color: '#64748b' }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography sx={{ fontSize: '0.9rem', color: '#475569', fontWeight: 500 }}>
                    <Link to="/dashboard" style={{ textDecoration: 'none', color: 'inherit' }}>Home Overview</Link>
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>

          <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', mb: 1, mt: 4, px: 2 }}>YOUR BOARDS</Typography>

          {boards.map((board) => (
            <ListItem key={board.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                sx={{
                  borderRadius: 2,
                  bgcolor: board.id === selectedBoardId ? '#eff6ff' : 'transparent',
                  borderLeft: board.id === selectedBoardId ? '3px solid #2563eb' : 'none',
                }}
                onClick={() => setSelectedBoardId(board.id)}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <ViewKanbanOutlinedIcon sx={{ fontSize: 20, color: board.id === selectedBoardId ? '#2563eb' : '#64748b' }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontSize: '0.9rem',
                        color: board.id === selectedBoardId ? '#2563eb' : '#475569',
                        fontWeight: board.id === selectedBoardId ? 600 : 500,
                      }}
                    >
                      {board.title}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}

          <Button
            startIcon={<AddIcon />}
            sx={{ textTransform: 'none', color: '#94a3b8', justifyContent: 'flex-start', px: 2, '&:hover': { bgcolor: 'transparent', color: '#64748b' } }}
            onClick={createNewBoard}
          >
            Create New Board
          </Button>
        </List>
      </Box>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 3, borderBottom: '1px solid #e2e8f0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#0f172a' }}>
              {boards.find(b => b.id === selectedBoardId)?.title || 'Loading...'}
            </Typography>
            <IconButton size="small" sx={{ border: '1px solid #e2e8f0', borderRadius: 1.5 }}>
              <StarBorderOutlinedIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ border: '1px solid #e2e8f0', borderRadius: 1.5 }}>
              <MoreHorizIcon fontSize="small" />
            </IconButton>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, border: '2px solid white' } }}>
              <Avatar src="https://i.pravatar.cc/150?img=1" />
              <Avatar src="https://i.pravatar.cc/150?img=2" />
              <Avatar src="https://i.pravatar.cc/150?img=3" />
            </AvatarGroup>
            <Button variant="outlined" startIcon={<AddIcon />} sx={{ textTransform: 'none', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: 2, fontWeight: 600 }}>
              Invite Members
            </Button>
          </Box>
        </Box>

        <DragDropContext onDragEnd={onDragEnd}>
          <Box sx={{ p: 3, display: 'flex', gap: 3, overflowX: 'auto', height: '100%', bgcolor: '#ffffff', alignItems: 'flex-start' }}>
            {columns.map((list) => (
              <Box key={list.id} sx={{ minWidth: 320, width: 320, bgcolor: '#f8fafc', borderRadius: 3, p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* List Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography sx={{ fontWeight: 600, color: '#0f172a' }}>{list.title}</Typography>
                    <Typography sx={{ fontSize: '0.8rem', color: '#94a3b8', bgcolor: '#e2e8f0', px: 1, borderRadius: 5 }}>{list.count}</Typography>
                  </Box>
                  <IconButton size="small">
                    <MoreHorizIcon fontSize="small" sx={{ color: '#94a3b8' }} />
                  </IconButton>
                </Box>

                <Droppable droppableId={list.id}>
                  {(provided, snapshot) => (
                    <Box
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        minHeight: 50,
                        transition: 'background-color 0.2s ease',
                        bgcolor: snapshot.isDraggingOver ? '#d6dfeb' : 'transparent',
                        borderRadius: 2
                      }}
                    >
                      {list.tasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <Paper
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              elevation={0}
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                boxShadow: snapshot.isDragging ? '0 10px 25px rgba(37,99,235,0.15)' : '0 1px 3px rgba(0,0,0,0.05)',
                                border: snapshot.isDragging ? '1px solid #2563eb' : '1px solid #e2e8f0',
                                transform: snapshot.isDragging ? 'rotate(3deg)' : 'none',
                                bgcolor: task.taskStatus==="done" ? '#dae1e9' : task.taskStatus==="progress"? "#84bbfa":'white',
                                opacity: task.taskStatus==="done" ? 0.7 : 1,
                                cursor: 'grab',
                                ...provided.draggableProps.style
                              }}
                            >
                              <Chip
                                label={task.tag}
                                size="small"
                                sx={{
                                  bgcolor: task.tagColor,
                                  color: task.isCompleted ? '#94a3b8' : 'white',
                                  fontWeight: 600,
                                  fontSize: '0.7rem',
                                  height: 20,
                                  borderRadius: 1,
                                  mb: 1.5
                                }}
                              />
                              <Typography
                                sx={{
                                  fontWeight: 500,
                                  color: task.isCompleted ? '#94a3b8' : '#0f172a',
                                  fontSize: '0.95rem',
                                  lineHeight: 1.4,
                                  mb: 2,
                                  textDecoration: task.isCompleted ? 'line-through' : 'none'
                                }}
                              >
                                {task.title}
                              </Typography>

                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box sx={{ display: 'flex', gap: 1.5, color: '#94a3b8' }}>
                                  {task.isCompleted ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
                                      <Typography sx={{ fontSize: '0.8rem' }}>Completed</Typography>
                                    </Box>
                                  ) : (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: task.date === 'Today' ? '#ef4444' : 'inherit' }} />
                                      <Typography sx={{ fontSize: '0.8rem', color: task.date === 'Today' ? '#ef4444' : 'inherit' }}>
                                        {task.date}
                                      </Typography>
                                    </Box>
                                  )}
                                  {task.attachments > 0 && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                      <AttachFileOutlinedIcon sx={{ fontSize: 16, transform: 'rotate(45deg)' }} />
                                      <Typography sx={{ fontSize: '0.8rem' }}>{task.attachments}</Typography>
                                    </Box>
                                  )}
                                </Box>
                                <Avatar src={task.avatar} sx={{ width: 24, height: 24 }} />
                              </Box>
                            </Paper>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>

                <Button
                  onClick={() => handleAddTask(list.id)}
                  startIcon={<AddIcon />}
                  sx={{ textTransform: 'none', color: '#94a3b8', justifyContent: 'flex-start', mt: 1, '&:hover': { bgcolor: 'transparent', color: '#64748b' } }}
                >
                  Add Task
                </Button>
              </Box>
            ))}
          </Box>
        </DragDropContext>

        <Box sx={{ p: 3, borderTop: '1px solid #e2e8f0' }}>
          <Button
            onClick={handleAddList}
            startIcon={<AddIcon />}
            sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, color: '#2563eb', borderColor: '#2563eb' }}
            variant="outlined"
          >
            Add New List
          </Button>
        </Box>
      </Box>
    </Box>
  );
}