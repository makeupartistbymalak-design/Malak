import {Platform} from "react-native";import Constants from "expo-constants";import * as Notifications from "expo-notifications";import {supabase} from "./supabase";\nNotifications.setNotificationHandler({handleNotification:async()=>({shouldShowAlert:true,shouldPlaySound:true,shouldSetBadge:false})});
export async function registerPushNotifications(){
 if(Platform.OS==="web"||!supabase)return null;
 const current=await Notifications.getPermissionsAsync();let status=current.status;
 if(status!=="granted"){const requested=await Notifications.requestPermissionsAsync();status=requested.status;}
 if(status!=="granted")return null;
 const projectId=Constants.easConfig?.projectId??Constants.expoConfig?.extra?.eas?.projectId;
 if(!projectId)throw new Error("Configure the EAS projectId before registering push notifications.");
 const token=(await Notifications.getExpoPushTokenAsync({projectId})).data;
 const {data:{user}}=await supabase.auth.getUser();if(!user)return null;
 const {error}=await supabase.from("device_tokens").upsert({user_id:user.id,expo_push_token:token,platform:Platform.OS},{onConflict:"expo_push_token"});
 if(error)throw error;return token;
}
