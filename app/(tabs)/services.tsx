import { ScrollView, Text, View, StyleSheet } from "react-native";
import { services } from "../../src/lib/data";
export default function Services() {
  return <ScrollView style={s.page} contentContainerStyle={{padding:20}}><Text style={s.title}>Our Services</Text>{services.map(item=><View key={item.name} style={s.card}><Text style={s.name}>{item.name}</Text><Text>{item.description}</Text><Text style={s.price}>{item.price} MAD</Text></View>)}</ScrollView>;
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#fff7fa"},title:{fontSize:28,fontWeight:"700",color:"#9b526c",marginBottom:16},card:{padding:18,backgroundColor:"white",borderRadius:16,marginBottom:12},name:{fontSize:18,fontWeight:"700"},price:{marginTop:8,color:"#9b526c",fontWeight:"700"}});