import type { ReactElement } from "react";


interface ButtonProps {
    variant:"primary"|"secondary";
    text: string;
    startIcon?:ReactElement;
    onClick?: () => void;
    fullWidth?: boolean;
    loading?: boolean
}


const variantClasses = {
    primary:"bg-purple-600 text-white " ,
    secondary: "bg-purple-200 text-purple-600"
}

const defaultStyles = " flex items-center px-4 py-2 rounded-md font-light"

export function Button(props:ButtonProps){ 
    return <button disabled = {props.loading} onClick={props.onClick} className=  {`${variantClasses[props.variant]} ${defaultStyles} ${props.fullWidth ? "w-full flex justify-center item-center":"" } ${props.loading ? "opacity-50":"" }`}>
        {props.startIcon}
        {props.text}
    </button>
}  