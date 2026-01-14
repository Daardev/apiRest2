const app = document.getElementById('id');
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const btn4 = document.getElementById('btn4');
const btn5 = document.getElementById('btn5');
const render = document.getElementById('render');

class GhibliApp {
  constructor(apiUrl = "https://ghibliapi.vercel.app/films") {
    this.apiUrl = apiUrl;
    this.data = [];
    this.getGhibli();
  }

  async getGhibli() {
    try {
      const res = await fetch(this.apiUrl);
      if (!res.ok) throw new Error("Error")
      this.data = await res.json()
      this.bindEvents();
    } catch(err){
      console.error('No se pudo cargar', err)
    }
  }

  bindEvents(){
    btn1.addEventListener('click', ()=> this.getTitle());
    btn2.addEventListener('click', ()=> this.getTituloyanio());
    btn3.addEventListener('click', ()=> this.getFiltrarAnio());
    btn4.addEventListener('click', ()=> this.getDescription());
    btn5.addEventListener('click', ()=> this.mostrarId());
  }

  renderTabla(data, columns) {
    const head = `
    <thead>
      <tr>
        ${columns.map(col => `<th>${col.header}</th>`).join('')}
      </tr>
    </thead>`;

    const body = `
    <tbody>
      ${data.map(item => `
        <tr>
          ${columns.map(col => `<td>${item[col.key]}</td>`).join('')}
        </tr>`).join('')}
    </tbody>`;

    render.innerHTML = `<table>${head}${body}</table>`;
  }

  getTitle() {
      console.clear();
      const filas = this.data.map((peli) => ({
        titulo: peli.title,
        director: peli.director
      }));
      console.table(filas);
  }

  getTituloyanio() {
      this.renderTabla(this.data, [
        { header: 'Título', key: 'title' },
        { header: 'Año', key: 'release_date' }
      ]);
  }

  getFiltrarAnio() {
      const n = parseInt(prompt('Ingrese el año (YYYY)'), 10);
      if (Number.isNaN(n)) return console.log('Número invalido');

      const filtrar = this.data.filter(p => p.release_date == n);
      if (filtrar.length === 0) return render.innerHTML = `<p>No hay películas de ese año</p>`;

      this.renderTabla(filtrar, [
          { header: 'Título', key: 'title' },
          { header: 'Año', key: 'release_date' }
        ])
  }

  getDescription() {
      this.renderTabla(this.data, [
        { header: 'Título', key: 'title' },
        { header: 'Descripción', key: 'description' }
      ])
  }

  mostrarId(){
      this.renderTabla(this.data, [
        { header: 'Id', key: 'id' },
      ])
  }
}

let api = new GhibliApp()