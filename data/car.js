class Car{
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;

  
  go(){
    if(this.speed > 200 && !this.isTrunkOpen){
      this.speed += 5;
    }

    // if(this.speed > 200){
    //   this.speed = 0;
    // }
  }

  brake(){
    if(this.speed > 0){
      this.speed -= 5; 
    }
  }

  openTrunk(){
    if(this.speed === 0){
      this.isTrunkOpen = true;
    }
  }
  
  closeTrunk(){
    this.isTrunkOpen = false;
  }
  
  displayInfo(){
    const trunk = this.isTrunkOpen? 'open' : 'closed';
    console.log(`${this.#brand} ${this.#model}, Speed: ${this.speed} km/h, Car Trunk: ${trunk}`);
  }

  constructor(f1){
    this.#brand = f1.brand;
    this.#model = f1.model;
  }
}


class RaceCar extends Car{
  acceleration;
  
  constructor(carDetails){
    super(carDetails);
    this.acceleration = carDetails.acceleration; 
  }

  go(){
    if(this.speed < 300){
      this.speed += this.acceleration;
    }
  }

  openTrunk(){
    this.isTrunkOpen = false;
  }

  closeTrunk(){
    this.isTrunkOpen = true;
  }

};


const car = new Car({
  brand: 'Toyata', 
  model:  'Corolla'
});
const car1 = new Car({
  brand: 'Tesla', 
  model:  'Model 3'
});

// car.closeTrunk();
// car.openTrunk();

// car.displayInfo();
// car.go();
// car.displayInfo();
// car.go();
// car.displayInfo();
// car.brake();
// car.displayInfo();
// car.brake();
// car.displayInfo();

// Top in the hierarchy
const raceCar = new RaceCar({
  brand: 'McLaren',
  model: '720s',
  acceleration: 20
});

// console.log(raceCar);
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();
// raceCar.go();
// raceCar.displayInfo();

// Went upto 300 km/h

