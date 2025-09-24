import { createBrowserRouter } from "react-router-dom";
import HomePage from "../components/HomePage";
import LogIn from "../components/LogIn";
import Counter from "../components/Counter";
import Flex from "../components/Flex";
import Language from "../components/Language";
import ListFavoriteUser from "../components/ListFavoriteUser";
import RandomNumber from "../components/RandomNumber";
import StatusMenu from "../components/StatusMenu";
import ToggleTheme from "../components/ToggleTheme";

export const index = createBrowserRouter([
    {path:"/homepage", element:<HomePage/>},
    {path:"/login", element:<LogIn/>},
    {path:"/counter", element:<Counter/>},
    {path:"/flex", element:<Flex/>},
    {path:"/language", element:<Language/>},
    {path:"/listfavoriteuser", element:<ListFavoriteUser/>},
    {path:"/randomnumber", element:<RandomNumber/>},
    {path:"/statusMenu", element:<StatusMenu/>},
    {path:"/toggletheme", element:<ToggleTheme/>}
])