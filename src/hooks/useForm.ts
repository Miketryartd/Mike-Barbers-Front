import { useState } from "react";
import type { ChangeEvent } from "react";

export function useForm<T extends object>(InitialValues: T) {
    const [values, setValues] = useState<T>(InitialValues);

    function handleChange(e: ChangeEvent<HTMLInputElement>){
        const {name, value} = e.target
        setValues(prev =>({...prev, [name]: value}));
    }

    function reset(){
        setValues(InitialValues)
    }

    return {values, handleChange, reset}
}