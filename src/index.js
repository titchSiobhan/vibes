import { getTag, chooseVibes, vibeChoice } from './vibetags.js';
import './style.css';
import { getQuote, quoteChoice, chooseVibe, showQuote } from './quotes.js';
import { getPhoto } from './api.js';

const form = document.querySelector('form');
const choice = document.querySelector('#vibe');

form.addEventListener('submit', async (e) => {
	e.preventDefault();

	clearImage();

	const vibeArray = chooseVibes(choice.value);
	const quotesArray = chooseVibe(choice.value);

	const photo = await getPhoto(vibeArray);

	if (!photo || !photo.src || !photo.src.medium) {
		return;
	}

	displayImage(photo);
});

function displayImage(photo) {
	if (!photo || !photo.src || !photo.src.medium) {
		console.error('Invalid photo object:', photo);
		return;
	}

	const imageArea = document.querySelector('.image');
    const imageBody = document.createElement('div');
    imageBody.setAttribute('class', 'popup');

	let imageContainer = document.createElement('img');
	imageContainer.setAttribute('class', 'img');

	imageContainer.setAttribute('class', 'img');
	imageContainer.src = photo.src.medium;
	imageContainer.alt = photo.alt;
	const photographer = document.createElement('div');
	photographer.textContent = `Photographer: ${photo.photographer}`;
	photographer.setAttribute('class', 'photographer');
	const pexels = document.createElement('a');
	pexels.href = 'https://www.pexels.com';
	pexels.textContent = 'Photos provided by Pexels';
    pexels.setAttribute('class', 'link')
	console.log(imageContainer);
	console.log(photographer);

	//close
	const close = document.createElement('div');
	close.setAttribute('class', 'close btn close-btn');
	close.textContent = 'X';

	close.addEventListener('click', clearImage);

	//quote
	const quoteBox = document.createElement('div');
	quoteBox.setAttribute('class', 'quote');
	quoteBox.textContent = showQuote(choice);

	//add to page
    imageArea.appendChild(imageBody);
	imageBody.appendChild(close);
	imageBody.appendChild(imageContainer);
	imageBody.appendChild(photographer);
	photographer.appendChild(pexels);
	imageBody.appendChild(quoteBox);
	return { imageBody, imageContainer, photographer, close, quoteBox, imageArea };
}

function clearImage() {
    const imageArea = document.querySelector('.image')
	const existingImageBody = document.querySelector('.popup');
	// const existingImage = document.querySelector('.img');
	// const existingPhotographer = document.querySelector('.photographer');
	// const existingQuote = document.querySelector('.quote');
	// const existingClose = document.querySelector('.close');
    if (existingImageBody) imageArea.removeChild(existingImageBody)
	// if (existingImage) imageBody.removeChild(existingImage);
	// if (existingPhotographer) imageBody.removeChild(existingPhotographer);
	// if (existingClose) imageBody.removeChild(existingClose);
	// if (existingQuote) imageBody.removeChild(existingQuote);
}
