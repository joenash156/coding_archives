import axios from "axios";


const apiKey = process.env.EXPO_PUBLIC_API_KEY;
const apiUrl = `https://pixabay.com/api/?key=${apiKey}`;


function formatUrl(params?: Record<string, any>): string {
  let url = `${apiUrl}&per_page=25&safesearch=true&aditors_choice=true`;
  if(!params) {
    return url;
  } else {
    let paramKeys = Object.keys(params)
    paramKeys.map((key) => {
      let value = key === "q" ? encodeURIComponent(params[key]) : params[key];
      url += `&${key}=${value}`
    })
    // console.log("final url", url);
    return url;
  }
  
} 

export async function apiCall(params?: Record<string, any>) {
  try{
    const response = await axios.get(formatUrl(params))
    const {data} = response;
    return {success: true, data};

  } catch(err: any) {
    console.log("Error:", err.message)
    return null;
  }
}
