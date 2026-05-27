const API_URL = "http://localhost:5000/run";


// RUN CODE
async function runCode(event) {

    // STOP PAGE REFRESH
    if (event) {

        event.preventDefault();
    }

    // CODE
    const code =
        document.getElementById(
            "editor"
        ).value;

    // LANGUAGE
    const language =
        document.getElementById(
            "language"
        ).value;

    // USER INPUT
    const userInput =
        document.getElementById(
            "userInput"
        ).value;

    // OUTPUT BOX
    const output =
        document.getElementById(
            "output"
        );

    output.innerText =
        "Running...";


    try {

        const response =
            await fetch(API_URL, {

            method: "POST",

            headers: {

                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({

                code: code,

                language: language,

                input: userInput
            })
        });


        const data =
            await response.json();


        console.log(data);


        output.innerText =
            data.output ||
            "No Output";


        // FIREBASE SAVE
        if (
            typeof saveCodeToFirebase
            !== "undefined"
        ) {

            saveCodeToFirebase(

                language,

                code,

                data.output
            );
        }

    }

    catch (error) {

        console.log(error);

        output.innerText =
            "Connection Error";
    }
}



// CLEAR CODE
function clearCode(event) {

    if (event) {

        event.preventDefault();
    }

    document.getElementById(
        "editor"
    ).value = "";

    document.getElementById(
        "userInput"
    ).value = "";

    document.getElementById(
        "output"
    ).innerText =
        "Output cleared";
}