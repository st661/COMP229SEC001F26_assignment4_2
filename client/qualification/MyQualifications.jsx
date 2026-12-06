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
import { listByOwner } from './api-qualification.js'
import { Navigate, Link } from 'react-router-dom'
import DeleteQualification from './DeleteQualification'

export default function MyQualifications() {
    const theme = useTheme()
    const [qualifications, setQualifications] = useState([])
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
                setQualifications(data)
            }
        })
        return function cleanup() {
            abortController.abort()
        }
    }, [])

    const removeQualification = (qualification) => {
        const updatedQualifications = [...qualifications]
        const index = updatedQualifications.indexOf(qualification)
        updatedQualifications.splice(index, 1)
        setQualifications(updatedQualifications)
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
                My Educations
                <Link to="/editor/qualification/new" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" startIcon={<Icon>add_box</Icon>}>
                        New Education or Qualification
                    </Button>
                </Link>
            </Typography>

            <List dense>
                {qualifications.map((qualification, i) => (
                    <span key={i}>
                        <ListItem button>
                            <ListItemAvatar>
                                <Avatar src={`/api/qualifications/logo/${qualification._id}?${new Date().getTime()}`}/>
                            </ListItemAvatar>
                            <ListItemText primary={qualification.name} secondary={`${qualification.completion} - ${qualification.description}`} />
                            {auth.isAuthenticated().user && auth.isAuthenticated().user._id === qualification.owner._id && (
                                <ListItemSecondaryAction>
                                    <Link to={`/editor/qualification/edit/${qualification._id}`}>
                                        <IconButton aria-label="Edit" color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    </Link>
                                    <DeleteQualification qualification={qualification} onRemove={removeQualification} />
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