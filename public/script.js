const generateBtn = document.getElementById('generateBtn');
const jokeContainer = document.getElementById('jokeContainer');
const jokeText = document.getElementById('jokeText');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const categorySelect = document.getElementById('categorySelect');
const shareBtn = document.getElementById('shareBtn');

// Event listeners
generateBtn.addEventListener('click', fetchJoke);
shareBtn.addEventListener('click', shareJoke);
categorySelect.addEventListener('change', fetchJoke);

async function fetchJoke() {
  try {
    // Hide previous content
    hideAllElements();
    loadingSpinner.classList.remove('hidden');

    const category = categorySelect.value;
    const endpoint = category === 'Any' ? '/api/joke' : `/api/joke/${category}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const joke = await response.json();

    loadingSpinner.classList.add('hidden');
    displayJoke(joke);
  } catch (error) {
    loadingSpinner.classList.add('hidden');
    showError('Failed to fetch joke. Please try again!');
    console.error('Error:', error);
  }
}

function displayJoke(joke) {
  let jokeHTML = '';

  if (joke.type === 'single') {
    jokeHTML = `<p class="joke-text">${escapeHtml(joke.text)}</p>`;
  } else if (joke.type === 'twopart') {
    jokeHTML = `
      <p class="joke-setup">${escapeHtml(joke.setup)}</p>
      <p class="joke-delivery">${escapeHtml(joke.delivery)}</p>
    `;
  }

  jokeText.innerHTML = jokeHTML;
  jokeContainer.classList.remove('hidden');
  hideErrorMessage();
}

function shareJoke() {
  const jokeContent = jokeText.innerText;

  if (navigator.share) {
    navigator.share({
      title: 'Check out this joke!',
      text: jokeContent
    });
  } else {
    // Fallback: Copy to clipboard
    navigator.clipboard.writeText(jokeContent);
    alert('Joke copied to clipboard!');
  }
}

function showError(message) {
  errorMessage.innerText = message;
  errorMessage.classList.remove('hidden');
}

function hideErrorMessage() {
  errorMessage.classList.add('hidden');
}

function hideAllElements() {
  jokeContainer.classList.add('hidden');
  errorMessage.classList.add('hidden');
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Load a joke on page load
window.addEventListener('load', fetchJoke);