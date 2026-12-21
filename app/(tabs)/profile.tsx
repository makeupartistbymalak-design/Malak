import { View, Text, StyleSheet, Linking, Pressable } from "react-native";
export default function Profile() {
  return <View style={s.page}><Text style={s.title}>About Malak</Text><Text style={s.body}>Professional makeup artistry for your most memorable moments.</Text><Pressable onPress={() => Linking.openURL("https://wa.me/212600000000")}><Text style={s.link}>Contact on WhatsApp</Text></Pressable><Pressable onPress={() => Linking.openURL("https://instagram.com/")}><Text style={s.link}>Instagram</Text></Pressable></View>;
}
const s=StyleSheet.create({page:{flex:1,padding:24,backgroundColor:"#fff7fa"},title:{fontSize:28,fontWeight:"700",color:"#9b526c"},body:{fontSize:16,marginVertical:16},link:{color:"#9b526c",fontWeight:"600",marginTop:14}});