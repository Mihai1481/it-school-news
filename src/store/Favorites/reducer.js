//initializam state ul
export const initialState = {
  products: [],
};

export function favoritesReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_FAVORITES": {
      //cautam produsul adaugat in produsele pe care le avem in state
      const isInList = state.products.find((product) => {
        return product.id === action.payload.id;
      });
      //daca produsul e deja in state returnam state ul
      if (isInList) {
        return state;
      } else {
        //daca produsul nu este in state, il adaugam la inceputul listei de produse
        const newState = {
          products: [action.payload, ...state.products],
        };
        return newState;
      }
    }

    case "REMOVE_FROM_FAVORITES": {
      //filtram produsele din state, elimand pe cel care are id venit din payload
      const filteredProducts = state.products.filter((product) => {
        return product.id !== action.payload;
      });
      const newState = {
        products: filteredProducts,
      };

      return newState;
    }
    //nu uitam sa returnam state ul pe cazul default

    default: {
      return state;
    }
  }
}
