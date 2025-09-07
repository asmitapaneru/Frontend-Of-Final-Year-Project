// import pic2 from './pic2.jpg'
// import pic3 from './pic3.jpg'
// import pic4 from './pic4.jpg'
// import pic5 from './pic5.jpg'

// let data_product=[
//     {
//         id:1,
//         name:"The Daily White Formal Shirt-A Classic Choice",
//         image:pic2,
//         new_price:1000,
//         old_price:1500,
//     },
//     {
//         id:2,
//         name:"The Black Standard Formal Shirt-A Classic Choice",
//         image:pic3,
//         new_price:1100,
//         old_price:1600,
//     },
//     {
//         id:3,
//         name:"Loose Fit Formal Stripe Shirt-Light Blue Stripe",
//         image:pic4,
//         new_price:1500,
//         old_price:2000,
//     },
//     {
//         id:4,
//         name:"Loose Fit White Formal Shirt-A Classic Choice",
//         image:pic5,
//         new_price:1000,
//         old_price:1300,
//     },
// ];
// export default data_product;

import Casualtshirt from '../Assests/Casualt-shirt.jfif';

const products = [
  // Casual category
  {
    id: 1,
    name: 'Casual T-Shirt',
    price: 19.99,
    category: 'casual',
    image: "http://localhost:3000/assets/Casualt-shirt.jfif",
  },
  {
    id: 2,
    name: 'Casual Jeans',
    price: 39.99,
    category: 'casual',
    image: 'https://via.placeholder.com/200x200?text=Casual+Jeans',
  },

  // Traditional category
  {
    id: 3,
    name: 'Traditional Kurta',
    price: 49.99,
    category: 'traditional',
    image: 'https://via.placeholder.com/200x200?text=Traditional+Kurta',
  },
  {
    id: 4,
    name: 'Ethnic Shawl',
    price: 29.99,
    category: 'traditional',
    image: 'https://via.placeholder.com/200x200?text=Ethnic+Shawl',
  },

  // Partywear category
  {
    id: 5,
    name: 'Party Dress',
    price: 59.99,
    category: 'partywear',
    image: 'https://via.placeholder.com/200x200?text=Party+Dress',
  },
  {
    id: 6,
    name: 'Evening Gown',
    price: 89.99,
    category: 'partywear',
    image: 'https://via.placeholder.com/200x200?text=Evening+Gown',
  },
];

export default products;
