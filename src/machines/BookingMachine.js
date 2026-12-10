import { createMachine, assign } from "xstate";

const BookingMachine = createMachine({
  id: "buy plane tickets",
  initial: "initial",
  context: {
    passengers: [],
    selectedCountry: '',
  },
  states: {
    initial: {
      on: {
        START: {
          target: "search",
        },
      },
    },
    search: {
      on: {
        CONTINUE: {
          target: "passengers",
          actions: assign({
            selectedCountry: ({event}) => event.selectedCountry
          })
        },
        CANCEL: {
          target: "initial",
          actions: assign({
            selectedCountry: ({context}) => context.selectedCountry = "",
          })
        },
      },
    },
    tickets: {
      on: {
        FINISH: {
          target: "initial",
          actions: assign({
            selectedCountry: ({context}) => context.selectedCountry = "",
            passengers: ({context}) => context.passengers = []
          })
        },
      },
    },
    passengers: {
      on: {
        DONE: "tickets",
        CANCEL: {
          target: "initial",
          actions: assign({
            selectedCountry: ({context}) => context.selectedCountry = "",
            passengers: ({context}) => context.passengers = []
          })
        },
        ADD: {
          target: "passengers",
          actions: assign(
            ({context, event}) => context.passengers.push(event.newPassenger)
          )
        }
      },
    },
  }, 
},
{
  actions: {
    imprimirInicio: () => console.log('Imprimir Inicio'),
    imprimirEntrada: () => console.log("Imprimir entrada a search"),
    imprimirSalida: () => console.log("Imprimir salida del search"),
  }
}
);

export default BookingMachine;