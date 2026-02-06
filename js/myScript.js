const ap1=Vue.createApp({
  data(){
    return{
      plantas:[
       {nombre:"Maíz sector-A", tipo:"Cereal", horas:10, humedad:20, sector:"A"},
       {nombre:"Jitomate ", tipo:"Hortaliza", horas:4, humedad:50},
       {nombre:"Sandía", tipo:"Cucurbitácea", horas:8, humedad:30},
       {nombre:"Fruta del dragón sector-B ", tipo:"Cactácea", horas:2, humedad:70, sector:"B"},
       {nombre:"Chile", tipo:"Hortaliza", horas:3, humedad:60},
       {nombre:"Durazno sector-A", tipo:"Caducifolio", horas:5, humedad:10, sector:"A"}
],
      menos:1,
      menos2:2,
      buscar:'',
    }
  },
  computed:{
    lasPlantas(){
      return this.plantas.filter(
        planta => planta.horas <= this.menos
      )
    },
    lasPlantas2(){
      return this.plantas.filter(
        planta => planta.humedad <= this.menos2
      )
    },
    plantasSector(){
  return this.plantas.filter(
    planta => planta.sector === "A" || planta.sector === "B"
  )
},

plantasEncontradas(){
  let valores=this.plantas.filter(planta => planta.nombre.includes(this.buscar));
  return valores
}
  
  }
});


