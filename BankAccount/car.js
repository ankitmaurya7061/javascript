function Car(name, model) {
    this.name = name;
    this.model = model;


    this.start = function () {
        console.log(this.name + "is started");
    };
    this.stop = function () {
        console.log(this.name + "is stopped");
    };
}

function RacingCar(name, model) {
    Car.call(this, name, model);

    this.nitroGas = 100;
    this.useNitro = function () {
        console.log("Nitro Gas: " +this.nitroGas);
    };
}

const race = new RacingCar("BMW","M4");
race.start();
race.useNitro();
race.stop();


function SUV(name, model) {
    Car.call(this, name, model);
    this.offRoading = "offroad";

    this.driveOffRoad = function () {
        console.log(this.name + "is driving offroad");
    };
}

const suv = new SUV("Mahindr", "Thar");
suv.start();
suv.driveOffRoad();
suv.stop();

function Sedan(name, model) {
    Car.call(this, name, model);
    this.Luxry = "Luxries";


    this.Luxry = function () {
        console.log(this.name + "is luxuries car");
    };
}

const sedan = new Sedan("Hundai", "Verna");
sedan.start();
sedan.Luxry();
sedan.stop();