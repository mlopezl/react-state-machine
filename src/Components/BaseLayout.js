import React from "react";
import { useMachine } from "@xstate/react";
import BookingMachine from "../machines/BookingMachine";

function BaseLayout(){
    const [state, send] = useMachine(BookingMachine);

    console.log("Nuesta maquina", state)
    console.log("Match initial? ", state.matches("initial"));
    console.log("Match tickects? ", state.matches("tickets"));
    console.log("Can finish?", state.can({type: "FINISH"}));
    console.log("Can start?", state.can({type: "START"}));
    return(
        <div>Hola</div>
    )
}

export default BaseLayout;