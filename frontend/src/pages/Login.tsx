import { Box, Button, Typography } from "@mui/material";
import CustomizedInput from "../components/input/customizedInput";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const auth = useAuth();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    try {
      toast.loading("Signing In", { id: "login" });
      console.log(auth);
      await auth?.login(email, password);
      toast.success("Signed In Successfully", { id: "login" });
    } catch (error) {
      toast.error(`Error In login: ${error}`);
    }
  };
  return (
    <Box
      width={"100%"}
      height={"90vh"}
      display={"flex"}
      flex={1}
    >
      <Box padding={10} mt={8} ml={10} display={{ md: "flex", sm: "none", xs: "none" }}>
        <img src="airobot.png" alt="" style={{ width: "400px" }} />
      </Box>
      <Box
        display={"flex"}
        flex={{ md: 0.5, xs: 1 }}
        justifyContent={"center"}
        alignItems={"center"}
        padding={2}
        ml={50}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            margin: "auto",
            padding: "30px",
            boxShadow: "10px 10px 20px #000",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "rgb(20, 48, 75)"
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h4"
              textAlign="center"
              padding={2}
              fontWeight={600}
            >
              Login
            </Typography>
            <CustomizedInput type="email" name="email" label="Email" />
            <CustomizedInput type="password" name="password" label="Password" />
            <Button
              type="submit"
              sx={{
                width: "50%",
                borderRadius: 6,
                bgcolor: "#00fffc",
                ":hover": {
                  bgcolor: "white",
                  color: "black",
                },
                margin:"auto",
                marginTop:"7px",
              }}
            >
              Login
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
