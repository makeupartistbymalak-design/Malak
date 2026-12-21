import "../src/i18n/setup";
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { restoreLanguage } from "../src/i18n/setup";
export default function RootLayout(){useEffect(()=>{void restoreLanguage()},[]);return <><StatusBar style="dark"/><Stack screenOptions={{headerShown:false}}/></>}
