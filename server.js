const express = require("express");

const cors = require("cors");

const bodyParser = require("body-parser");

const fs = require("fs");

const { exec } = require("child_process");

const app = express();


// MIDDLEWARE
app.use(cors());

app.use(bodyParser.json());


// TEST ROUTE
app.get("/", (req, res) => {

    res.send("Backend is running");

});


// RUN CODE API
app.post("/run", (req, res) => {

    const code = req.body.code;

    const language = req.body.language;

    const userInput = req.body.input || "";

    let fileName = "";

    let command = "";


    // PYTHON
    if (language === "python") {

        fileName = "temp.py";

        fs.writeFileSync(fileName, code);

        command = "python temp.py";
    }


    // JAVASCRIPT
    else if (language === "javascript") {

        fileName = "temp.js";

        fs.writeFileSync(fileName, code);

        command = "node temp.js";
    }


    // UNSUPPORTED
    else {

        return res.json({

            output: "Language not supported"
        });
    }


    // EXECUTE CODE
    const child = exec(

        command,

        (error, stdout, stderr) => {

            if (error) {

                return res.json({

                    output:
                        stderr || error.message
                });
            }

            res.json({

                output:
                    stdout || "No Output"
            });
        }
    );


    // USER INPUT
    child.stdin.write(userInput);

    child.stdin.end();

});


// SERVER START
app.listen(5000, () => {

    console.log(

        "Server running on http://localhost:5000"
    );

});