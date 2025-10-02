import { TextField } from "@mui/material";

type Props = {
  name: string;
  type: string;
  label: string;
};

const CustomizedInput = (props: Props) => {
  return (
    <TextField
      slotProps={{
        inputLabel: {
          style: {
            color: "white",
            border: "none",
          },
        },
        input: {
          style: {
            width: "400px",
            borderRadius: "10px",
            fontSize: "20px",
            color: "white",
            margin:" 10px",
          },
        },
      }}
      name={props.name}
      type={props.type}
      label={props.label}
    />
  );
};

export default CustomizedInput;
