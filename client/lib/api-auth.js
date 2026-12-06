const signin = async (user) => {
    try {
        let response = await fetch("/auth/signin/", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(user),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) {
            return data || { error: "Unable to reach the server" };
        }
        return data;
    } catch (err) {
        console.log(err);
        return { error: "Unable to reach the server" };
    }
};

const signout = async () => {
    try {
        let response = await fetch("/auth/signout/", {
            method: "POST",
            credentials: "include",
        });
        return await response.json().catch(() => ({ message: "Signed out" }));
    } catch (err) {
        console.log(err);
        return { message: "Signed out" };
    }
};

export { signin, signout };