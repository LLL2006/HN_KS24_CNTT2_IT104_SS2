const typeConsole = (type = "log") => {
    if(typeof console[type] === "function") {
        console[type](`Đây là type: ${type}`);
    } else {
        console.log(`Type "${type}" không hợp lệ`);
    }
}

typeConsole();
typeConsole("warn");
typeConsole("error");
typeConsole("log");
typeConsole("abc");