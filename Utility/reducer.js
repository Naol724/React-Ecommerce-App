import { Type } from "./action.Type";

export const initialState = {
  basket: [],
};

export const reducer = (state, action) => {
  switch (action.type) {

    // ✅ ADD ITEM
    case Type.ADD_TO_BASKET: {
      const index = state.basket.findIndex(
        item => item.id === action.item.id
      );

      // item not in basket
      if (index === -1) {
        return {
          ...state,
          basket: [...state.basket, { ...action.item, amount: 1 }],
        };
      }

      // item already exists → increase amount
      const updatedBasket = [...state.basket];
      updatedBasket[index] = {
        ...updatedBasket[index],
        amount: updatedBasket[index].amount + 1,
      };

      return {
        ...state,
        basket: updatedBasket,
      };
    }

    // ✅ REMOVE / DECREMENT ITEM
    case Type.REMOVE_FROM_BASKET: {
      const index = state.basket.findIndex(
        item => item.id === action.id
      );

      const newBasket = [...state.basket];

      if (index >= 0) {
        if (newBasket[index].amount > 1) {
          newBasket[index] = {
            ...newBasket[index],
            amount: newBasket[index].amount - 1,
          };
        } else {
          newBasket.splice(index, 1);
        }
      }

      return {
        ...state,
        basket: newBasket,
      };
    }

    default:
      return state;
  }
};
