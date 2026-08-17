const cds = require("@sap/cds");
const { Books } = cds.entities;

module.exports = service => {
    const db = cds.db;
    service.on('READ', 'BooksSet', async(req, res) => {
        results = [];
        results = await db.run([SELECT.from(Books)]);
            // .where({ Id: req.data.Id })
        return results;
    })

    service.before('CREATE', 'BooksSet', req => {
        if(req.data.Price < 0) req.error(400, `Price cannot be negative`); 
    })

    service.on('CREATE', 'BooksSet', async(req, res) => {
        results = [];
        results = await db.run([INSERT.into(Books).entries(req.data)])
                          .then((resolve, reject) => {
                            if(resolve) return req.data;
                            return req.error(400, `Bad request, unable to insert the data`)
                          })
                          .catch(error => req.error(500, `Server Down, Try again ${error.toString()}`))
    })

    service.on('UPDATE', 'BooksSet', async(req, res) => {
        results = [];
        results = await db.run([UPDATE(Books).set(req.data).where({Id: req.data.Id})])
                          .then((resolve, reject) => {
                            if(resolve) return req.data;
                            return req.error(400, `Bad request, unable to update the data`)
                          })
                          .catch(error => req.error(500, `Server Down, Try again ${error.toString()}`))
    })

    service.after('UPDATE', 'BooksSet', req => {
        console.log(`Price has been updated: ${req.Price}`);
    })
    service.on('DELETE', 'BooksSet', async(req, res) => {
        results = [];
        results = await db.run([DELETE.from(Books).where({Id: req.data.Id})])
                          .then((resolve, reject) => {
                            if(resolve) return req.data;
                            return req.error(400, `Bad request, unable to delete the data`)
                          })
                          .catch(error => req.error(500, `Server Down, Try again ${error.toString()}`))
    })
}