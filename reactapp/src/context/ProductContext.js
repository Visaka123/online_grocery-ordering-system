import React, { createContext, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [frontendProducts, setFrontendProducts] = useState([]); // Products added from Admin UI
  const [backendProducts, setBackendProducts] = useState([]); // Products fetched from backend

  const allProducts = [...backendProducts, ...frontendProducts]; // Merge both

  return (
    <ProductContext.Provider
      value={{
        allProducts,
        frontendProducts,
        setFrontendProducts,
        backendProducts,
        setBackendProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
