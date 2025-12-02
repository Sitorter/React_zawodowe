import React from "react";
import Form from "./form";

const Książka = props => (
    <div className="Ksiazka">
        {props.author}: <b>{props.tytul}</b> stron: {props.strony}
    </div>
);




export default Książka;