// let app=require("./src/app.js");

// app.listen(process.env.db_server,()=> {
//     console.log("Server running on http://localhost:3000");
// });


let app = require("./src/app.js");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});