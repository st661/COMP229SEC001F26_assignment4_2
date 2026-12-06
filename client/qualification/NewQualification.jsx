import React, { useState } from "react";
import {
    Card,
    CardActions,
    CardContent,
    Button,
    TextField,
    Typography,
    Icon,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import auth from "../lib/auth-helper";
import { create } from "./api-qualification.js";
import { Link, Navigate } from "react-router-dom";

export default function NewQualification() {
    const theme = useTheme();
    const [values, setValues] = useState({
        name: "",
        completion: "",
        description: "",
        redirect: false,
        error: "",
    });
    const jwt = auth.isAuthenticated();

    const handleChange = (name) => (event) => {
        const value = event.target.value;
        // const value = name === "description" ? event.target.files[0] : event.target.value;
        setValues({ ...values, [name]: value });
        // setValues({ ...values, [name]: event.target.value });
    };

    const clickSubmit = () => {
        let qualificationData = new FormData();
        values.name && qualificationData.append("name", values.name);
        values.completion && qualificationData.append("completion", values.completion);
        values.description && qualificationData.append("description", values.description);
        create(
            { userId: jwt.user._id },
            { t: jwt.token },
            qualificationData
        ).then((data) => {
            if (data.error) {
                setValues({ ...values, error: data.error });
            } else {
                setValues({ ...values, error: "", redirect: true });
            }
        });
    };

    if (values.redirect) {
        return <Navigate to={"/editor/qualifications"} />;
    }

    return (
        <Card
            sx={{
                maxWidth: 600,
                margin: "auto",
                textAlign: "center",
                mt: 5,
                pb: 2,
            }}
        >
            <CardContent>
                <Typography
                    variant="h6"
                    component="h2"
                    sx={{ mt: 2, color: theme.palette.primary.main }}
                >
                    New Qualification
                </Typography>

                <br />

                {/* <input
                    accept="image/*"
                    onChange={handleChange("image")}
                    style={{ display: "none" }}
                    id="icon-button-file"
                    type="file"
                />
                <label htmlFor="icon-button-file">
                    <Button
                        variant="contained"
                        color="secondary"
                        component="span"
                        startIcon={<AddPhotoAlternateIcon />}
                    >
                        Upload Image
                    </Button>
                </label> */}
                {/* <span style={{ marginLeft: "10px" }}>
                    {values.image ? values.image.name : ""}
                </span> */}

                {/* <br /> */}

                <TextField
                    id="name"
                    label="Name"
                    value={values.name}
                    onChange={handleChange("name")}
                    required
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />

                <br />

                {/* <TextField
                    id="completion"
                    label="Completion"
                    type="date"
                    value={values.completion}
                    onChange={handleChange("completion")}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    margin="normal"
                    sx={{ my: 1, width: 300 }}
                /> */}

                <TextField
                    id="completion"
                    label="Completion"
                    value={values.completion}
                    onChange={handleChange("completion")}
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />

                <br />

                <TextField
                    id="description"
                    label="Description"
                    multiline
                    rows={2}
                    value={values.description}
                    onChange={handleChange("description")}
                    margin="normal"
                    sx={{ mx: 1, width: 300 }}
                />

                <br />

                {values.error && (
                    <Typography component="p" color="error" sx={{ mt: 1 }}>
                        <Icon color="error" sx={{ verticalAlign: "middle", mr: 1 }}>
                            error
                        </Icon>
                        {values.error}
                    </Typography>
                )}
            </CardContent>

            <CardActions sx={{ justifyContent: "center" }}>
                <Button color="primary" variant="contained" onClick={clickSubmit} sx={{ mb: 2, mx: 1 }}>
                    Submit
                </Button>

                <Link to="/editor/qualifications" style={{ textDecoration: "none" }}>
                    <Button variant="contained" sx={{ mb: 2, mx: 1 }}>
                        Cancel
                    </Button>
                </Link>
            </CardActions>
        </Card>
    );
}