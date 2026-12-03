

async function callApi() {
    try {
        const response = await fetch("/api/hello");

        const data = await response.json();

        alert(data.message);

    } catch (error) {
        console.error(error);
        alert("Unable to connect to API");
    }
}

