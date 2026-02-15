import express from 'express'
import bodyParser from 'body-parser'
import NoteNeDBServices from './models/NoteNeDBServices.js'

const NeDB = new NoteNeDBServices()
const app = express()
const port = 3000

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.set('view engine', 'ejs')

// Page d’accueil
app.get('/', async (req, res) => {
    const list = await NeDB.readNotes()
    res.render('pages/formulaire_note', { list })
})

// Ajout d’une note
app.post('/', async (req, res) => {
    await NeDB.createNote(req.body)
    const list = await NeDB.readNotes()
    res.render('pages/formulaire_note', { list })
})

// Suppression d'une note
app.delete('/notes/:id', async (req, res) => {
    await NeDB.deleteNote(req.params.id)
    res.json({ success: true });

})


app.listen(port, () => {
    console.log(`App listening at http://localhost:${port}`)
})