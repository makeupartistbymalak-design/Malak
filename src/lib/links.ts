import { Linking } from "react-native";
import { business } from "./business";
export const openWhatsApp = () => Linking.openURL(business.whatsapp);
export const openInstagram = () => Linking.openURL(business.instagram);
export const callMalak = () => Linking.openURL("tel:" + business.phone);
