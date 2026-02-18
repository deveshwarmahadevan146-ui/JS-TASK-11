class Login {
    constructor(name, pwd) {
        this.username = name;
        this.password = pwd;
    }

    validateCredentials() {
        if (this.username === "john") {
            if (this.password === "123") {
                console.log("LOGIN SUCCESSFUL");
            } else {
                console.log("INVALID PASSWORD");
            }
        } else {
            console.log("INVALID USERNAME");
        }
    }
}

let result = new Login("john", "13");
result.validateCredentials();
