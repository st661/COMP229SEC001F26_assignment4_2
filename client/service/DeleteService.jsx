import React, { useState } from "react";
import PropTypes from "prop-types";
import {
    IconButton,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogContentText,
    DialogTitle,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import auth from "../lib/auth-helper.js";
import { remove } from "./api-service.js";

export default function DeleteService(props) {
    const [open, setOpen] = useState(false);

    const jwt = auth.isAuthenticated();

    const clickButton = () => {
        setOpen(true);
    };

    const deleteService = () => {
        remove({ serviceId: props.service._id }, { t: jwt.token }).then((data) => {
            if (data.error) {
                console.error(data.error);
            } else {
                setOpen(false);
                props.onRemove(props.service);
            }
        });
    };

    const handleRequestClose = () => {
        setOpen(false);
    };

    return (
        <>
            <IconButton aria-label="Delete" onClick={clickButton} color="error">
                <DeleteIcon />
            </IconButton>

            <Dialog open={open} onClose={handleRequestClose}>
                <DialogTitle>Delete {props.service.name}</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Comfirm to delete your service <strong>{props.service.name}</strong>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleRequestClose} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={deleteService} color="error" autoFocus>
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

DeleteService.propTypes = {
    service: PropTypes.object.isRequired,
    onRemove: PropTypes.func.isRequired,
};