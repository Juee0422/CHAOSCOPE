export async function fetchNews() {

const API_KEY = "daa344caf88040e78e4ab711277c9a6f"

const url =
`https://newsapi.org/v2/everything?q=crisis OR economy OR war OR cyberattack&language=en&sortBy=publishedAt&apiKey=${API_KEY}`

const response = await fetch(url)
const data = await response.json()

return data.articles.slice(0,5)

}