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
import { remove } from "./api-qualification.js";

export default function DeleteQualification(props) {
    const [open, setOpen] = useState(false);

    const jwt = auth.isAuthenticated();

    const clickButton = () => {
        setOpen(true);
    };

    const deleteQualification = () => {
        remove({ qualificationId: props.qualification._id }, { t: jwt.token }).then((data) => {
            if (data.error) {
                console.error(data.error);
            } else {
                setOpen(false);
                props.onRemove(props.qualification);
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
                <DialogTitle>Delete {props.qualification.name}</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Comfirm to delete your qualification <strong>{props.qualification.name}</strong>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleRequestClose} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={deleteQualification} color="error" autoFocus>
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

DeleteQualification.propTypes = {
    qualification: PropTypes.object.isRequired,
    onRemove: PropTypes.func.isRequired,
};