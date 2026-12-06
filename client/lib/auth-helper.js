import { signout } from "./api-auth.js";

const auth = {
    isAuthenticated() {
        if (typeof window === "undefined") return false;

        const jwt = sessionStorage.getItem("jwt");
        if (!jwt || jwt === "undefined" || jwt === "null") return false;

        try {
            return JSON.parse(jwt);
        } catch (error) {
            sessionStorage.removeItem("jwt");
            return false;
        }
    },

    authenticate(jwt, cb) {
        if (typeof window !== "undefined") {
            sessionStorage.setItem("jwt", JSON.stringify(jwt));
        }
        cb();
    },

    clearJWT(cb) {
        if (typeof window !== "undefined") {
            sessionStorage.removeItem("jwt");
        }

        signout().then(() => {
            document.cookie = "t=; expires=Thu, 01 Jan 2027 00:00:00 UTC; path=/;"
            cb();
        });
    },

    updateUser(user, cb) {
        if (typeof window !== "undefined") {
            const stored = sessionStorage.getItem("jwt");
            if (stored) {
                try {
                    const auth = JSON.parse(stored);
                    auth.user = {
                        ...auth.user,
                        _id: user._id,
                        name: user.name,
                        email: user.email,
                        editor: user.editor,
                        admin: user.admin,
                        role: user.role,
                    };
                    sessionStorage.setItem("jwt", JSON.stringify(auth));
                } catch (error) {
                    sessionStorage.removeItem("jwt");
                }
            }
        }
        if (typeof cb === "function") cb();
    },
};

export default auth;