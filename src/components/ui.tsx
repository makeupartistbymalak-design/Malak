import { StyleSheet, Text, TextProps, View, ViewProps } from "react-native";
export function Heading({children,...props}:TextProps){return <Text {...props} style={[styles.heading,props.style]}>{children}</Text>}
export function Surface({children,...props}:ViewProps){return <View {...props} style={[styles.surface,props.style]}>{children}</View>}
const styles=StyleSheet.create({heading:{fontSize:26,fontWeight:"700",color:"#8f4e65"},surface:{backgroundColor:"#fff",borderRadius:16,padding:16}});