function handleError(req, res) {
    // Your code to handle the error
}

function getErrorMessage(errMsg) {
    if (errMsg?.code === 11000) {
        return "Email already exists";
    }
    if (errMsg?.errors) {
        const firstError = Object.values(errMsg.errors)[0];
        if (firstError?.message) {
            return firstError.message;
        }
    }
    if (errMsg?.message) {
        return errMsg.message;
    }
    return "Could not complete the request";
}

// Export the controller function
export default {
    handleError: handleError,
    getErrorMessage: getErrorMessage
};