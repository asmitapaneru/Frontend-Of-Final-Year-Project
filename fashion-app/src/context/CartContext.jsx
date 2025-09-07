// import React, { createContext, useState, useEffect, useContext } from 'react';
// import { useAuth } from './AuthContext'; // Make sure this is correctly imported

// // Create Cart Context
// export const CartContext = createContext();

// const CartProvider = ({ children }) => {
//   const { user } = useAuth();
//   const [cartItems, setCartItems] = useState([]);

//   // Load cart from localStorage for logged-in user
//   useEffect(() => {
//     if (user?.email) {
//       try {
//         const savedCart = localStorage.getItem(`cart_${user.email}`);
//         setCartItems(savedCart ? JSON.parse(savedCart) : []);
//       } catch (error) {
//         console.error('Failed to parse user cart from localStorage:', error);
//         setCartItems([]);
//       }
//     } else {
//       setCartItems([]); // Clear cart if user logs out
//     }
//   }, [user]);

//   // Save cart to localStorage only for logged-in user
//   useEffect(() => {
//     if (user?.email) {
//       try {
//         localStorage.setItem(`cart_${user.email}`, JSON.stringify(cartItems));
//       } catch (error) {
//         console.error('Failed to save cart to localStorage:', error);
//       }
//     }
//   }, [cartItems, user]);

//   // Add product or increase quantity if same id & size exists
//   const addToCart = (product) => {
//     if (!user?.email) {
//       alert('Please login to add items to your cart.');
//       return;
//     }

//     setCartItems((prevItems) => {
//       const existing = prevItems.find(
//         (item) => item.id === product.id && item.size === product.size
//       );

//       if (existing) {
//         return prevItems.map((item) =>
//           item.id === product.id && item.size === product.size
//             ? { ...item, quantity: item.quantity + product.quantity }
//             : item
//         );
//       } else {
//         return [...prevItems, product];
//       }
//     });
//   };

//   // Remove item by id and size
//   const removeFromCart = (target) => {
//     setCartItems((prevItems) =>
//       prevItems.filter(
//         (item) => !(item.id === target.id && item.size === target.size)
//       )
//     );
//   };

//   // Increment quantity of item by 1
//   const incrementQuantity = (id, size) => {
//     setCartItems((prevItems) =>
//       prevItems.map((item) =>
//         item.id === id && item.size === size
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   };

//   // Decrement quantity of item by 1 (min 1)
//   const decrementQuantity = (id, size) => {
//     setCartItems((prevItems) =>
//       prevItems.map((item) =>
//         item.id === id && item.size === size && item.quantity > 1
//           ? { ...item, quantity: item.quantity - 1 }
//           : item
//       )
//     );
//   };

//   // Update quantity to a specific number
//   const updateQuantity = (id, size, newQty) => {
//     if (newQty < 1) return;
//     setCartItems((prevItems) =>
//       prevItems.map((item) =>
//         item.id === id && item.size === size ? { ...item, quantity: newQty } : item
//       )
//     );
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         addToCart,
//         removeFromCart,
//         incrementQuantity,
//         decrementQuantity,
//         updateQuantity,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// // Hook to use cart context
// export const useCart = () => useContext(CartContext);

// export default CartProvider;

import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext'; // Ensure AuthContext is working

// Create Cart Context
export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  // ✅ Load cart for logged-in user
  useEffect(() => {
    if (user?.email) {
      try {
        const savedCart = localStorage.getItem(`cart_${user.email}`);
        setCartItems(savedCart ? JSON.parse(savedCart) : []);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setCartItems([]);
      }
    } else {
      setCartItems([]); // Clear cart if logged out
    }
  }, [user]);

  // ✅ Save cart to localStorage
  useEffect(() => {
    if (user?.email) {
      try {
        localStorage.setItem(`cart_${user.email}`, JSON.stringify(cartItems));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }
  }, [cartItems, user]);

  // ✅ Add product or update quantity
  const addToCart = (product) => {
    if (!user?.email) {
      alert('Please login to add items to your cart.');
      return;
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.id === product.id && item.size === product.size
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id && item.size === product.size
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...prevItems, product];
    });
  };

  // ✅ Remove item by ID & Size
  const removeFromCart = (target) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.id === target.id && item.size === target.size)
      )
    );
  };

  // ✅ Increment item quantity
  const incrementQuantity = (id, size) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ✅ Decrement item quantity
  const decrementQuantity = (id, size) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.size === size && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ✅ Update quantity to a specific number
  const updateQuantity = (id, size, newQty) => {
    if (newQty < 1) return;
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ✅ Hook to use Cart Context
export const useCart = () => useContext(CartContext);

export default CartProvider;
