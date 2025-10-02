import { Link } from "react-router-dom"

type Props = {
    to: string;
    bg: string;
    text: string;
    textcolor: string;
    onclick?: () => Promise<void>;
}

const NavigationLink = (props: Props) => {
  return <Link to={props.to} className={`bg-${props.bg} text-${props.textcolor} px-4 py-2 rounded-md hover:scale-105 transition-transform duration-200`} onClick={props.onclick}>{props.text}</Link>
}

export default NavigationLink