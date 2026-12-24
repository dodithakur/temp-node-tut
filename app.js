var http = require('http')
var fs = require('fs')

http
  .createServer(function (req, res) {
    // const text = fs.readFileSync('./content/big.txt', 'utf8')
    // res.end(text)
    const fileStream = fs.createReadStream('./content/big.txt', 'utf8')
    fileStream.on('open', () => {
      fileStream.pipe(res)
    })
    fileStream.on('error', (err) => {
      res.end(err)
    })
  })
  .listen(5000)

  //Method	Purpose
// res.write()	Sends a chunk of response data
// res.end()	Finishes the response
// res.end('Hello')	Sends final data and finishes the response
// fileStream.pipe(res)	Streams data and normally ends the response automatically

