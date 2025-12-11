const obj ={
  name:"john",
  greet: function(){
    console.log(`hello ${this.name}`);
  }
}

obj.greet();