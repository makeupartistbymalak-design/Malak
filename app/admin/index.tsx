import { View, Text, StyleSheet } from "react-native";
export default function AdminScreen() {
  return <View style={s.container}><Text style={s.title}>Malak • Admin</Text><Text>Booking management will appear here when an authenticated admin session is connected.</Text></View>;
}
const s = StyleSheet.create({container:{flex:1,padding:24,justifyContent:"center",backgroundColor:"#fff7fa"},title:{fontSize:28,fontWeight:"700",marginBottom:12,color:"#9b526c"}});