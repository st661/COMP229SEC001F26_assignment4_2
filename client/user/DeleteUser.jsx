import React, { useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import auth from "../lib/auth-helper.js";
import { remove } from "./api-user.js";
import { Navigate } from "react-router-dom";

export default function DeleteUser({ userId }) {
    const [open, setOpen] = useState(false);
    const [redirect, setRedirect] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    const jwt = auth.isAuthenticated();

    const clickButton = () => {
        setOpen(true);
    };

    const deleteAccount = async () => {
        setDeleting(true);
        setError("");

        try {
            const data = await remove({ userId }, { t: jwt.token });
            if (data?.error) {
                setError(data.error);
            } else {
                auth.clearJWT(() => {});
                setRedirect(true);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to delete account.");
        } finally {
            setDeleting(false);
        }
    };

    const handleRequestClose = () => {
        setOpen(false);
    };

    if (redirect) {
        return <Navigate to="/" />;
    }

    return (
        <>
            <IconButton
                aria-label="Delete account"
                onClick={clickButton}
                color="error"
            >
                <DeleteIcon />
            </IconButton>

            <Dialog open={open} onClose={handleRequestClose}>
                <DialogTitle>Delete Account</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Do you want to delete your account? If you delete once, it cannot be repaired.
                    </DialogContentText>
                    {error && (
                        <DialogContentText color="error" role="alert">
                            {error}
                        </DialogContentText>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleRequestClose} color="primary" disabled={deleting}>
                        Cancel
                    </Button>
                    <Button
                        onClick={deleteAccount}
                        color="error"
                        variant="contained"
                        autoFocus
                        disabled={deleting}
                    >
                        {deleting ? "Deleting..." : "Confirm"}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

DeleteUser.propTypes = {
    userId: PropTypes.string.isRequired,
};