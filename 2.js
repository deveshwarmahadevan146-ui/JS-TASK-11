class Person {
  constructor() {
    this._name = "";
  }

  set name(value) {
    this._name = value;
  }

  get name() {
    return this._name;
  }
}

let p = new Person();

p.name = "Devesh";

console.log(p.name);
