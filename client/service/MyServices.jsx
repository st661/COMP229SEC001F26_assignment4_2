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
import { listByOwner } from './api-service.js'
import { Navigate, Link } from 'react-router-dom'
import DeleteService from './DeleteService'

export default function MyServices() {
    const theme = useTheme()
    const [services, setServices] = useState([])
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
                setServices(data)
            }
        })
        return function cleanup() {
            abortController.abort()
        }
    }, [])

    const removeService = (service) => {
        const updatedServices = [...services]
        const index = updatedServices.indexOf(service)
        updatedServices.splice(index, 1)
        setServices(updatedServices)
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
                My Services
                <Link to="/editor/service/new" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" startIcon={<Icon>add_box</Icon>}>
                        New Service
                    </Button>
                </Link>
            </Typography>

            <List dense>
                {services.map((service, i) => (
                    <span key={i}>
                        <ListItem button>
                            <ListItemAvatar>
                                <Avatar src={`/api/services/logo/${service._id}?${new Date().getTime()}`}/>
                            </ListItemAvatar>
                            <ListItemText primary={service.name} secondary={service.description} />
                            {auth.isAuthenticated().user && auth.isAuthenticated().user._id === service.owner._id && (
                                <ListItemSecondaryAction>
                                    <Link to={`/editor/service/edit/${service._id}`}>
                                        <IconButton aria-label="Edit" color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    </Link>
                                    <DeleteService service={service} onRemove={removeService} />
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