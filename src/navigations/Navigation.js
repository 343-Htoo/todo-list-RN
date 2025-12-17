import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Home } from "../components/Home";
import { Create } from "../components/Create";


const Stack = createNativeStackNavigator();

const NavigationStack = () => {
    return (
        <Stack.Navigator initialRouteName="home" screenOptions={{headerShown:false}}>
            <Stack.Screen
             name="home" 
             component={Home}
            //  for page transition
             options={{
                presentation:"modal"
             }}
             />
            <Stack.Screen 
            name="create" 
            component={Create}
            options={{
                    // Use 'modal' presentation for a slide-up effect on both platforms
                    presentation: 'modal', 
                    // Optional: You can explicitly define the animation type
                    animation: 'slide_from_bottom', 
                }}
            />
        </Stack.Navigator>
    ) 
}

const AppNavigation = () => {
    return (
        <NavigationContainer>
            <NavigationStack/>
        </NavigationContainer>
    )
}

export default AppNavigation;