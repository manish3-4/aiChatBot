import { AppBar, Toolbar } from "@mui/material";
import Logo from "../logo";
import { useAuth } from "../../context/AuthContext";
import NavigationLink from "../link/link";


const Header = () => {
  const authData = useAuth();

  return (
    <AppBar
      sx={{
        bgcolor: "transparent",
        position: "static",
        boxShadow: "none",
      }}
    >
      <Toolbar sx={{ display: "flex" }}>
        <Logo />
        {authData?.isLoggedIn ? (
          <>
            <NavigationLink
              to={"/chat"}
              bg={"#00fffc"}
              text="Go to chat"
              textcolor="black"
            />
            <NavigationLink
              to={"/"}
              bg={"#51538f"}
              text="Logout"
              textcolor="white"
              onclick={authData.logout}
            />
          </>
        ) : (
          <>
            <NavigationLink
              to={"/login"}
              bg={"#00fffc"}
              text="login"
              textcolor="black"
            />
            <NavigationLink
              to={"/signup"}
              bg={"#51538f"}
              text="signup"
              textcolor="white"
            />
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
