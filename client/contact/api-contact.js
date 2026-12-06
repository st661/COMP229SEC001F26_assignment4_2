const handleResponse = async (response) => {
    try {
        const data = await response.json();
        return data;
    } catch (err) {
        console.error("Failed to parse response JSON:", err);
        throw err;
    }
};

const handleError = (err) => {
    console.error("API call failed:", err);
    throw err;
};

const create = async (contact) => {
    try {
        const response = await fetch("/api/contacts", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(contact),
        });
        return await handleResponse(response);
    } catch (err) {
        return handleError(err);
    }
};

export { create };