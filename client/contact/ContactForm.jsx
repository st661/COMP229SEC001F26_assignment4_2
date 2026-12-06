import React, { useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    TextField,
    CardActions,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
} from "@mui/material";
import { Link } from "react-router-dom";
import { create } from "./api-contact";

export default function ContactForm() {
    const [values, setValues] = useState({
        firstname: "",
        lastname: "",
        phonenumber: "",
        email: "",
        description: "",
        error: "",
    });
    const [open, setOpen] = useState(false);

    const handleChange = (name) => (event) => {
        setValues({ ...values, [name]: event.target.value });
    };

    const handleClose = () => {
        setOpen(false);
    };

    const clickSubmit = () => {
        const user = {
            firstname: values.firstname || undefined,
            lastname: values.lastname || undefined,
            phonenumber: values.phonenumber || undefined,
            email: values.email || undefined,
            description: values.description || undefined,
        };

        create(user).then((data) => {
            if (data.error) {
                setValues({ ...values, error: data.error });
            } else {
                setValues({
                    firstname: "",
                    lastname: "",
                    phonenumber: "",
                    email: "",
                    description: "",
                    error: "",
                });
                setOpen(true);
            }
        });
    };
    return (
        <div>
            <Card
                sx={{
                    maxWidth: 500,
                    margin: "0 auto",
                    mt: 3,
                    p: 2,
                    textAlign: "center",
                }}
            >
                <CardContent>
                    <Typography variant="h6" sx={{ fontSize: 18 }}>
                        Contact Form
                    </Typography>

                    <TextField
                        id="firstname"
                        label="FirstName"
                        sx={{ width: "100%", mb: 2 }}
                        value={values.firstname}
                        onChange={handleChange("firstname")}
                        margin="normal"
                    />
                    <TextField
                        id="lastname"
                        label="LastName"
                        sx={{ width: "100%", mb: 2 }}
                        value={values.lastname}
                        onChange={handleChange("lastname")}
                        margin="normal"
                    />
                    <TextField
                        id="phonenumber"
                        label="PhoneNumber"
                        sx={{ width: "100%", mb: 2 }}
                        value={values.phonenumber}
                        onChange={handleChange("phonenumber")}
                        margin="normal"
                    />
                    <TextField
                        id="email"
                        label="Email"
                        sx={{ width: "100%", mb: 2 }}
                        value={values.email}
                        onChange={handleChange("email")}
                        margin="normal"
                    />
                    <TextField
                        id="description"
                        label="Description"
                        multiline
                        rows={3}
                        sx={{ width: "100%", mb: 2 }}
                        value={values.description}
                        onChange={handleChange("description")}
                        margin="normal"
                    />

                    {values.error && (
                        <Typography color="error" sx={{ mt: 1 }}>
                            {values.error}
                        </Typography>
                    )}
                </CardContent>
                <CardActions>
                    <Button
                        color="primary"
                        variant="contained"
                        onClick={clickSubmit}
                        sx={{ margin: "0 auto", mb: 2 }}
                    >
                        Submit
                    </Button>
                </CardActions>
            </Card>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>New Submission</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        New submission successfully sent.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Link to="/home">
                        <Button
                            color="primary"
                            autoFocus
                            variant="contained"
                            onClick={handleClose}
                        >
                            Close
                        </Button>
                    </Link>
                </DialogActions>
            </Dialog>
        </div>
    );
}