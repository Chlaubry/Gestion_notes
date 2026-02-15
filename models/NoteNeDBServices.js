import Datastore from 'nedb';


export default class NoteNeDBServices {
    constructor() {
        this.db = new Datastore({ filename: '../notes.db', autoload: true })
    }

    createNote(data){
        const nouvelleNote = {
            _id: data.id,
            title: data.title,
            content: data.content,
            date: new Date().toISOString()
        }
        return new Promise((resolve, reject) => {
            this.db.insert(nouvelleNote,(err,note) => {
                if (err) reject(err);
                else resolve(note);
            });
        });
}

    readNotes() {
        return new Promise((resolve, reject) => {
            this.db.find({}, (err, notes) => {
                if (err) reject(err);
                else resolve(notes);
            });
        });
}


    deleteNote(id){
        return new Promise((resolve,reject) => {
            this.db.remove({_id: id}, (err, note)=> {
                if (err) reject(err);
                else resolve(note);
            });
        });  
}
}
