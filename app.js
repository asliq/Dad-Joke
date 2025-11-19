const jokeBtn = document.getElementById('jokeBtn');
const joke = document.getElementById('joke');

jokeBtn.addEventListener('click', generateJoke);

// Sayfa yüklendiğinde ilk şakayı getir
generateJoke();

async function generateJoke() {
    try {
        joke.textContent = 'Yükleniyor...';
        
        const config = {
            headers: {
                'Accept': 'application/json'
            }
        };
        
        const res = await fetch('https://icanhazdadjoke.com', config);
        const data = await res.json();
        
        joke.textContent = data.joke;
    } catch (error) {
        joke.textContent = 'Hata! Şaka yüklenemedi. Tekrar deneyin.';
        console.error('Error:', error);
    }
}
