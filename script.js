class Alumno {
    constructor(nombre, apellidos, fecha_nac, localidad, sexo, nota_media) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fecha_nac = fecha_nac;
        this.localidad = localidad;
        this.sexo = sexo;
        this.nota_media = nota_media;
    }

    toString() {
        return "Nombre: " + this.nombre + ", Apellidos: " + this.apellidos + ", Fecha nacimiento: " + this.fecha_nac + ", Localidad: " + this.localidad + ", Sexo: " + this.sexo + ", Nota media: " + this.nota_media;
    }
}


const a1 = new Alumno("Paco", "Rodriguez Diaz", "11/08/2005", "Sevilla", "hombre", 8.2);
const a2 = new Alumno("Maria", "Hernandez Lopez", "10/07/2003", "Mairena del Alcor", "Mujer", 5.5);
const a3 = new Alumno("Carlos", "Garcia Perez", "15/03/2004", "Dos Hermanas", "hombre", 7.3);
const a4 = new Alumno("Lucia", "Martinez Sanchez", "22/09/2005", "Alcala de Guadaira", "Mujer", 9.6);
const a5 = new Alumno("Antonio", "Lopez Romero", "03/12/2003", "Sevilla", "hombre", 6.1);
const a6 = new Alumno("Carmen", "Fernandez Ruiz", "17/05/2004", "Carmona", "Mujer", 8.4);
const a7 = new Alumno("Javier", "Sanchez Torres", "09/01/2005", "Utrera", "hombre", 4.9);
const a8 = new Alumno("Elena", "Perez Moreno", "28/06/2003", "Mairena del Aljarafe", "Mujer", 7.5);
const a9 = new Alumno("Daniel", "Gomez Castillo", "14/11/2004", "Sevilla", "hombre", 10.0);
const a10 = new Alumno("Ana", "Jimenez Castro", "05/02/2005", "Dos Hermanas", "Mujer", 6.8);
const a11 = new Alumno("Manuel", "Ruiz Delgado", "19/04/2003", "Ecija", "hombre", 5.1);
const a12 = new Alumno("Paula", "Moreno Ortiz", "30/08/2004", "Sevilla", "Mujer", 9.8);
const a13 = new Alumno("Alejandro", "Diaz Molina", "12/10/2005", "Utrera", "hombre", 7.8);
const a14 = new Alumno("Sofia", "Alvarez Romero", "21/01/2004", "Camas", "Mujer", 8.2);
const a15 = new Alumno("Adrian", "Torres Medina", "07/07/2003", "Carmona", "hombre", 3.3);
const a16 = new Alumno("Claudia", "Castro Vega", "16/12/2005", "Sevilla", "Mujer", 9.9);
const a17 = new Alumno("Sergio", "Ortega Navarro", "25/05/2004", "Alcala de Guadaira", "hombre", 6.6);
const a18 = new Alumno("Marta", "Romero Gil", "08/03/2003", "Dos Hermanas", "Mujer", 7.4);
const a19 = new Alumno("David", "Molina Herrera", "13/09/2005", "Mairena del Alcor", "hombre", 4.4);
const a20 = new Alumno("Isabel", "Vargas Leon", "02/06/2004", "Sevilla", "Mujer", 9.1);
const a21 = new Alumno("Isabel", "Vargas Leon", "02/06/2004", "Sevilla", "Mujer", 9.1);




const alumnos = [
    a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20, a21
];

const cuerpo = document.getElementById("cuerpo");

for (let alumno of alumnos) {
    const tr = document.createElement("tr");

    const tdnombre = document.createElement("td");
    tdnombre.textContent = alumno.nombre;

    const tdapellidos = document.createElement("td");
    tdapellidos.textContent = alumno.apellidos;

    const tdfecha = document.createElement("td");
    tdfecha.textContent = alumno.fecha_nac;

    const tdlocalidad = document.createElement("td");
    tdlocalidad.textContent = alumno.localidad;

    const tdsexo = document.createElement("td");
    tdsexo.textContent = alumno.sexo;

    const tdnota = document.createElement("td");
    tdnota.textContent = alumno.nota_media;

    tr.appendChild(tdnombre);
    tr.appendChild(tdapellidos);
    tr.appendChild(tdfecha);
    tr.appendChild(tdlocalidad);
    tr.appendChild(tdsexo);
    tr.appendChild(tdnota);

    cuerpo.appendChild(tr);
}


// 4 funcionalidad filtrar por nombre + limpieza de datos + mostar max y min  + añadir nuevo + eliminar por nombre
    function imprimir_tabla(alumnos) {
        const cuerpo = document.getElementById("cuerpo");

        vaciar_tabla();

        alumnos.forEach(alumno => {
            const tr = document.createElement("tr");
            cuerpo.appendChild(tr);

            Object.values(alumno).forEach(dato => {
                const td = document.createElement("td");
                td.textContent = dato;
                tr.appendChild(td);
            });
        });
    }

    imprimir_tabla(alumnos);



    function filtrar_nombre() {
        const nombre = window.prompt("introduce el nombre ");
        if (nombre === null || nombre.trim() === "") return;

        alumnos
            .filter(alumno => alumno.nombre.toLowerCase().includes(nombre.trim().toLowerCase()))
            .forEach(alumno => console.log(alumno.toString()));
    }

    function vaciar_tabla() {
        const cuerpo = document.getElementById("cuerpo");
        cuerpo.textContent = "";
    }

    function mostar_max_min() {
        const mejor_alumno = alumnos.reduce((mejor, alumno) =>
            alumno.nota_media > mejor.nota_media ? alumno : mejor);
        console.log(`El alumno con mejor nota es: ${mejor_alumno.toString()}`);

        const peor_alumno = alumnos.reduce((peor, alumno) =>
            alumno.nota_media < peor.nota_media ? alumno : peor);
        console.log(`El alumno con peor nota es: ${peor_alumno.toString()}`);
    }

    function añadir_alumno() {
        let nombre = window.prompt("Introduce el nombre");
        let apellidos = window.prompt("Introduce los apellidos");
        let localidad = window.prompt("Introduce la localidad");
        let fecha_nac = window.prompt("Introduce la fecha de nacimiento");
        let sexo = window.prompt("Introduce el sexo");
        let nota_media = parseFloat(window.prompt("Introduce la nota media"));

        if (nombre && apellidos && localidad && fecha_nac && sexo && nota_media) {
            const nuevo_alumno = new Alumno(nombre.trim(), apellidos.trim(),
                fecha_nac.trim(), localidad.trim(), sexo.trim(), nota_media);
            alumnos.push(nuevo_alumno);
            console.log("Ha sido añadido");

            imprimir_tabla(alumnos);
        }
    }

    function resetear_tabla(){
        imprimir_tabla(alumnos);
    }


    function eliminar_alumno() {
        const nombre = window.prompt("introduce el nombre ");
        if (nombre === null || nombre.trim() === "") return;

        const buscar = alumnos.filter(alumno =>
            alumno.nombre.toLowerCase().includes(nombre.trim().toLowerCase())
        );
        buscar.forEach(alumno => {
            console.log(alumno.toString());
            alumnos.splice(alumnos.indexOf(alumno), 1);
            console.log("Ha sido eliminado");
        });

        imprimir_tabla(alumnos);
    }


    function total_alumnos(){
        console.log("total de alumnos " + alumnos.length);
    }

    function eliminar_duplicados(){
        
        imprimir_tabla(alumnos);
    }