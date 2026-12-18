import { Image, useColorScheme } from 'react-native'
import DarkLogo from "../assets/logo/donect_dark_logo.jpg"
import LightLogo from "../assets/logo/donect_light_logo.jpg"

export default function ThemedLogo({ ...props }) {

  const colorScheme = useColorScheme();

  const logo = colorScheme === "dark" ? DarkLogo : LightLogo;

  return (
    <Image source={logo} {...props} />
  )
}
