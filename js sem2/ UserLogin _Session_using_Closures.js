function createUserSession(userName) {

    let loggedIn = false;

    return {

        login() {
            loggedIn = true;
            console.log(userName + " logged in");
        },

        logout() {
            loggedIn = false;
            console.log(userName + " logged out");
        },

        isLoggedIn() {
            return loggedIn;
        }

    };
}