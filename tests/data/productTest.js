import {Appliance, Product , Clothing} from '../../data/products.js';

describe('test suite: Product Classes', () => {
  it('Product class', () => {
    const obj1 = new Product({
      id: "901eb2ca-386d-432e-82f0-6fb1ee7bf969",
      image: "images/products/blackout-curtain-set-beige.webp",
      name: "Blackout Curtains Set 4-Pack - Beige",
      rating: {
        stars: 4.5,
        count: 232
      },
      priceCents: 4599,
      keywords: [
        "bedroom",
        "curtains",
        "home"
      ]
    });

    expect(obj1.id).toEqual("901eb2ca-386d-432e-82f0-6fb1ee7bf969");
    expect(obj1.name).toEqual("Blackout Curtains Set 4-Pack - Beige");
    expect(obj1.extraInfoHTML()).toEqual('');
    expect(obj1.getPrice()).toEqual('$45.99');
  });

  it('Clothing class', () => {
    const obj2 = new Clothing({
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    priceCents: 799,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  });

    expect(obj2.name).toEqual("Adults Plain Cotton T-Shirt - 2 Pack");
    expect(obj2.extraInfoHTML()).toContain('Size Chart');
    expect(obj2.getPrice()).toEqual('$7.99');

  });

  it('Appliacne class', () => {
    const obj3 = new Appliance({
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    priceCents: 1899,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ],
    type: "appliance",
    instructionLink: "images/appliance-instructions.png",
    warrantyLink: "images/appliance-warranty.png",
    });

    expect(obj3.name).toEqual("2 Slot Toaster - Black");
    expect(obj3.extraInfoHTML()).toContain('InstructionLink');
    expect(obj3.getPrice()).toEqual('$18.99');

  });

  
});