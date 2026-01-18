import { createClient } from 'pexels';
import { getTag, vibeChoice } from './vibetags';
import { displayImage } from './display';   
async function getPhoto(vibeArray) {
try{

const client = createClient('0c9UcD5lvR7bKNlQnJhLem3iaGdcvYtfa53PZlgwerF7SZnvdwH4oRcD');
const query = getTag(vibeChoice);

    const response = await client.photos.search({ query, per_page: 1 });
console.log("response:", response);
console.log("response.photos:", response.photos);
console.log("response.photos[0]:", response.photos[0]);
    return response.photos[0];  // MUST RETURN THIS
  } catch (err) {
    console.error("Error fetching photo:", err);
  }
  
}


export {getPhoto}