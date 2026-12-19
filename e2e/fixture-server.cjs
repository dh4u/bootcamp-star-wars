const http = require('http')
const base = 'http://127.0.0.1:4174/api'
const names = ['Luke Skywalker', 'Leia Organa', 'Han Solo', 'Darth Vader', 'R2-D2']

http.createServer((req, res) => {
  const path = new URL(req.url, base).pathname
  let data
  if (path === '/api/people/') data = { count: names.length, results: [] }
  else if (/^\/api\/people\/\d+\/?$/.test(path)) {
    const id = Number(path.split('/')[3])
    data = { name: names[id - 1] || 'Unknown', gender: 'unknown',
      species: [`${base}/species/1/`], homeworld: `${base}/planets/1/`,
      films: [`${base}/films/1/`] }
  } else if (path === '/api/species/1/') data = { name: 'Human' }
  else if (path === '/api/planets/1/') data = { name: 'Tatooine' }
  else if (path === '/api/films/1/') data = { title: 'A New Hope', episode_id: 4, release_date: '1977-05-25', url: `${base}/films/1/` }
  else { res.writeHead(404); res.end(); return }
  res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
  res.end(JSON.stringify(data))
}).listen(4174, '127.0.0.1')
