const response = await fetch('https://dummyjson.com/products?limit=100')
const data = await response.json()
export const result = new Array(10000).fill(null).map((index) => data.products[index % 100])