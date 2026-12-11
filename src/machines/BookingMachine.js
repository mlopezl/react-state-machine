import { createMachine, assign, fromPromise } from "xstate";
import { fetchCountries } from "../Utils/api";

const fillCountries = {
  initial: 'loading',
  states: {
    loading: {
      invoke: {
        id: 'getCountries',
        src: fromPromise(() => fetchCountries()),
        onDone: {
          target: 'success',
          actions: assign({ countries: ({event}) => event.output})
        },
        onError: {
          target: 'failure',
          actions: assign({error: "Fallo el request"}),
        }
      }
    },
    success: {},
    failure: {
      on: {
        RETRY: { target: 'loading'}
      }
    }
  }
}

const BookingMachine = createMachine({
  id: "buy plane tickets",
  initial: "initial",
  context: {
    passengers: [],
    selectedCountry: '',
    countries: [],
    error: '',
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
      ...fillCountries,
    },
    tickets: {
      after: {
        5000: {
          target: "initial",
          actions:  assign({
            selectedCountry: ({context}) => context.selectedCountry = "",
            passengers: ({context}) => context.passengers = []
          })
        }
      },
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
        DONE: {
          target: "tickets",
          guard: "moreThanOnePassenger",
        },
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
  },
  guards: {
    moreThanOnePassenger: ({context}) => {
      return context.passengers.length > 0;
    }
  },
}
);

export default BookingMachine;