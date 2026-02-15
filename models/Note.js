export default class Note{

    /**
     * Constructeur de la classe Note
     * @param {json} data 
     */
  constructor(data){   
    if(undefined != data._id) {
      this._id = data._id;
    } 
    if(undefined != data.title) {
      this.title = data.title;
    } else {
      this.title = "";
    }
    if(undefined != data.content) {
      this.content = data.content;
    } else {
      this.content = "";
    }
    if(undefined != data.date) {
      this.date = new Date.toLocaleDateString("fr-FR");
    }
  }
}
