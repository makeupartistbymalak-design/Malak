import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
export default function TabLayout() {
  return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:"#9b526c",tabBarStyle:{backgroundColor:"#fff",borderTopColor:"#f0dce4"}}}>
    <Tabs.Screen name="index" options={{title:"Home",tabBarIcon:({color,size})=><Ionicons name="home-outline" color={color} size={size}/>}}/>
    <Tabs.Screen name="services" options={{title:"Services",tabBarIcon:({color,size})=><Ionicons name="sparkles-outline" color={color} size={size}/>}}/>
    <Tabs.Screen name="book" options={{title:"Book",tabBarIcon:({color,size})=><Ionicons name="calendar-outline" color={color} size={size}/>}}/>
    <Tabs.Screen name="portfolio" options={{title:"Portfolio",tabBarIcon:({color,size})=><Ionicons name="images-outline" color={color} size={size}/>}}/>
    <Tabs.Screen name="profile" options={{title:"Profile",tabBarIcon:({color,size})=><Ionicons name="person-outline" color={color} size={size}/>}}/>
  </Tabs>;
}