import React, { useState, useEffect } from 'react'
import {
    Paper,
    List,
    ListItem,
    ListItemAvatar,
    ListItemSecondaryAction,
    ListItemText,
    Avatar,
    IconButton,
    Icon,
    Button,
    Typography,
    Divider
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import { useTheme } from '@mui/material/styles'
import auth from '../lib/auth-helper.js'
import { listByOwner } from './api-project.js'
import { Navigate, Link } from 'react-router-dom'
import DeleteProject from './DeleteProject'

export default function MyProjects() {
    const theme = useTheme()
    const [projects, setProjects] = useState([])
    const [redirectToSignin, setRedirectToSignin] = useState(false)
    const jwt = auth.isAuthenticated()

    useEffect(() => {
        const abortController = new AbortController()
        const signal = abortController.signal
        listByOwner(
            { userId: jwt.user._id },
            { t: jwt.token },
            signal
        ).then((data) => {
            if (data.error) {
                setRedirectToSignin(true)
            } else {
                setProjects(data)
            }
        })
        return function cleanup() {
            abortController.abort()
        }
    }, [])

    const removeProject = (project) => {
        const updatedProjects = [...projects]
        const index = updatedProjects.indexOf(project)
        updatedProjects.splice(index, 1)
        setProjects(updatedProjects)
    }

    if (redirectToSignin) {
        return <Navigate to="/signin" />
    }

    return (
        <Paper
            elevation={4}
            sx={{
                maxWidth: 600,
                m: 'auto',
                mt: 5,
                p: 3
            }}
        >
            <Typography
                variant="h6"
                sx={{
                    mb: 3,
                    ml: 1,
                    color: theme.palette.primary.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}
            >
                My Projects
                <Link to="/editor/project/new" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" startIcon={<Icon>add_box</Icon>}>
                        New Project
                    </Button>
                </Link>
            </Typography>

            <List dense>
                {projects.map((project, i) => (
                    <span key={i}>
                        <ListItem button>
                            <ListItemAvatar>
                                <Avatar src={`/api/projects/logo/${project._id}?${new Date().getTime()}`}/>
                            </ListItemAvatar>
                            <ListItemText primary={project.name} secondary={`${project.completion} - ${project.description}`} />
                            {auth.isAuthenticated().user && auth.isAuthenticated().user._id === project.owner._id && (
                                <ListItemSecondaryAction>
                                    <Link to={`/editor/project/edit/${project._id}`}>
                                        <IconButton aria-label="Edit" color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    </Link>
                                    <DeleteProject project={project} onRemove={removeProject} />
                                </ListItemSecondaryAction>
                            )}
                        </ListItem>
                        <Divider />
                    </span>
                ))}
            </List>
        </Paper>
    )
}