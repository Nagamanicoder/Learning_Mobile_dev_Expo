import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from "./screens/Home";
import Details from './screens/Details';
import Profile from './screens/Profile';


const Stack = createNativeStackNavigator();

function RootStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name="home"
                component={Home}
            />

            <Stack.Screen 
                name="details"
                component={Details}
            />

            <Stack.Screen 
                name="profile"
                component={Profile}
            />
        </Stack.Navigator>
    )
}


export default function App() {
    return (
        <NavigationContainer>
            <RootStack />
        </NavigationContainer>
    )
    
}