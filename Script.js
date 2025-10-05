async function fetchData() {
    const loadingText = document.getElementById('loading');
    const dataText = document.getElementById('data');

    loadingText.style.display = 'block'; //show loading msg
    dataText.textContent = ''; //clear previous data

    try {
        const response = await new Promise((resolve, reject) => {
            setTimeout(
                () =>
                    Math.random() > 0.5 ? resolve("Data loaded successfully") : reject(),
                3000
            );
        });
        dataText.textContent = response; //show fetched data
    } catch (error) {
        loadingText.style.display = 'none';
        dataText.textContent = 'Error loading data';
    }   finally {
        loadingText.style.display = 'none'; //hide loading msg
    }
}