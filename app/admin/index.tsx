import {useEffect,useState} from "react";
import {ScrollView,View,Text,StyleSheet,Pressable,Alert,ActivityIndicator,TextInput} from "react-native";
import {Link} from "expo-router";
import {supabase} from "../../src/lib/supabase";
import {business} from "../../src/lib/business";

type Appointment={id:string;reference:string;customer_name:string;phone:string;appointment_date:string;start_time:string;status:string;payment_status:string;price_mad:number|null;services?:{name:string}|null};
export default function AdminScreen(){
 const [loading,setLoading]=useState(true),[authorized,setAuthorized]=useState(false),[items,setItems]=useState<Appointment[]>([]);
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[loginError,setLoginError]=useState("");
 const load=async()=>{
  if(!supabase){setLoading(false);return;}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user){setAuthorized(false);setItems([]);setLoading(false);return;}
  const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",user.id).single();
  if(profileError||profile?.role!=="admin"){setAuthorized(false);setLoading(false);return;}
  setAuthorized(true);
  const {data,error}=await supabase.from("appointments").select("id,reference,customer_name,phone,appointment_date,start_time,status,payment_status,price_mad,services(name)").order("appointment_date",{ascending:true}).limit(100);
  if(error)Alert.alert("Admin",error.message);
  setItems((data as any)||[]);setLoading(false);
 };
 useEffect(()=>{void load();const sub=supabase?.auth.onAuthStateChange(()=>{void load()});return()=>sub?.data.subscription.unsubscribe()},[]);
 const login=async()=>{
  setLoginError("");
  if(!supabase){setLoginError("Connexion indisponible : Supabase n’est pas configuré pour ce site. Ajoutez EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY dans Cloudflare Pages, puis redéployez.");return;}
  if(!email.trim()||!password){setLoginError("Veuillez saisir votre adresse e-mail et votre mot de passe.");return;}
  setBusy(true);
  try{
   const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
   if(error){setLoginError("Connexion refusée : "+error.message);return;}
   const {data:{user}}=await supabase.auth.getUser();
   if(!user){setLoginError("La connexion n’a pas pu être vérifiée. Réessayez.");return;}
   const {data:profile,error:profileError}=await supabase.from("profiles").select("role").eq("id",user.id).single();
   if(profileError||profile?.role!=="admin"){await supabase.auth.signOut();setAuthorized(false);setLoginError("Accès refusé : ce compte n’a pas le rôle administrateur.");return;}
   setAuthorized(true);setLoading(true);await load();
  }catch(e){setLoginError("Erreur de connexion. Vérifiez votre réseau et la configuration Supabase, puis réessayez.");}
  finally{setBusy(false);}
 };
 const logout=async()=>{await supabase?.auth.signOut();setAuthorized(false);setItems([]);setPassword("");};
 const setStatus=async(a:Appointment,status:string)=>{if(!supabase)return;const {error}=await supabase.from("appointments").update({status,updated_at:new Date().toISOString()}).eq("id",a.id);if(error){Alert.alert("Update failed",error.message);return;}const {data:{user}}=await supabase.auth.getUser();await supabase.from("appointment_status_history").insert({appointment_id:a.id,old_status:a.status,new_status:status,changed_by:user?.id});void load();};
 const recordCash=async(a:Appointment)=>{if(!supabase||!a.price_mad){Alert.alert("Payment","Set a service price before recording payment.");return;}const {data:{user}}=await supabase.auth.getUser();const {error}=await supabase.from("payments").insert({appointment_id:a.id,amount_mad:a.price_mad,method:"cash",recorded_by:user?.id});if(error){Alert.alert("Payment",error.message);return;}await supabase.from("appointments").update({payment_status:"paid"}).eq("id",a.id);void load();};
 if(loading)return <View style={s.center}><ActivityIndicator color="#B76E79"/><Text style={s.copy}>Loading secure dashboard…</Text></View>;
 if(!authorized)return <ScrollView style={s.page} contentContainerStyle={s.loginWrap} keyboardShouldPersistTaps="handled"><Text style={s.logo}>MAKE UP ARTIST</Text><Text style={s.title}>Malak · Business panel</Text><Text style={s.copy}>Sign in to manage bookings, services, prices and availability.</Text><Text style={s.label}>Administrator email</Text><TextInput value={email} onChangeText={v=>{setEmail(v);setLoginError("");}} placeholder="Email address" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} textContentType="username" returnKeyType="next" style={s.input}/><Text style={s.label}>Password</Text><TextInput value={password} onChangeText={v=>{setPassword(v);setLoginError("");}} placeholder="Password" secureTextEntry autoCapitalize="none" textContentType="password" returnKeyType="go" onSubmitEditing={()=>void login()} style={s.input}/>{loginError? <Text accessibilityRole="alert" style={s.error}>{loginError}</Text>:null}<Pressable disabled={busy} onPress={()=>void login()} accessibilityRole="button" accessibilityLabel="Secure sign in" style={({pressed})=>[s.button,pressed&&s.buttonPressed,busy&&s.buttonDisabled]}><Text style={s.buttonText}>{busy?"Signing in…":"Secure sign in"}</Text></Pressable><Text style={s.security}>Administrator access only. New sign-ups cannot grant themselves admin permissions.</Text><Link href="/(tabs)/profile" style={s.link}>Customer account</Link></ScrollView>;
 const pending=items.filter(x=>x.status==="pending").length;
 const today=new Date().toLocaleDateString("en-CA",{timeZone:business.timezone});
 const todayCount=items.filter(x=>x.appointment_date===today).length;
 const revenue=items.filter(x=>x.payment_status==="paid").reduce((n,x)=>n+(Number(x.price_mad)||0),0);
 return <ScrollView style={s.page} contentContainerStyle={{padding:18,paddingBottom:40}}><View style={s.topRow}><View><Text style={s.logo}>MALAK · ADMIN</Text><Text style={s.title}>Business dashboard</Text><Text style={s.copy}>Appointment management · Morocco</Text></View><Pressable onPress={logout} style={s.logout}><Text style={s.logoutText}>Sign out</Text></Pressable></View><View style={s.nav}><Link href="/admin/services" style={s.navLink}>Services & prices</Link><Link href="/admin/availability" style={s.navLink}>Availability</Link><Link href="/admin/blocked-dates" style={s.navLink}>Blocked dates</Link></View><View style={s.stats}><Stat label="Today" value={String(todayCount)}/><Stat label="Pending" value={String(pending)}/><Stat label="Collected" value={revenue.toLocaleString("fr-MA")+" MAD"}/></View><View style={s.header}><Text style={s.section}>Appointment requests</Text><Pressable onPress={()=>void load()}><Text style={s.refresh}>Refresh ↻</Text></Pressable></View>{items.length===0?<Text style={s.copy}>No appointments yet.</Text>:items.map(a=><View key={a.id} style={s.card}><Text style={s.name}>{a.customer_name}</Text><Text style={s.meta}>{a.services?.name||"Makeup service"} · {a.appointment_date} · {String(a.start_time).slice(0,5)}</Text><Text style={s.meta}>{a.phone} · {a.reference}</Text><Text style={s.status}>{a.status.toUpperCase()} · {a.payment_status.toUpperCase()}</Text><View style={s.actions}>{a.status==="pending"&&<><Action label="Confirm" onPress={()=>setStatus(a,"confirmed")}/><Action label="Reject" onPress={()=>setStatus(a,"rejected")}/></>}{a.status==="confirmed"&&<Action label="Complete" onPress={()=>setStatus(a,"completed")}/ >}{a.status==="completed"&&a.payment_status!=="paid"&&<Action label="Record cash" onPress={()=>recordCash(a)}/>}</View></View>)}</ScrollView>;
}
function Stat({label,value}:{label:string;value:string}){return <View style={s.stat}><Text style={s.statValue}>{value}</Text><Text style={s.statLabel}>{label}</Text></View>}
function Action({label,onPress}:{label:string;onPress:()=>void}){return <Pressable onPress={onPress} style={s.action}><Text style={s.actionText}>{label}</Text></Pressable>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#F8EDE7"},center:{flex:1,backgroundColor:"#F8EDE7",justifyContent:"center",alignItems:"center",padding:28},loginWrap:{flexGrow:1,justifyContent:"center",padding:26},logo:{fontSize:15,letterSpacing:4,color:"#B76E79",fontWeight:"700",marginTop:8},title:{fontSize:30,color:"#50362F",fontWeight:"700",marginTop:14},copy:{color:"#806c64",lineHeight:21,marginTop:10},label:{color:"#50362F",fontWeight:"700",marginTop:20,marginBottom:7},input:{backgroundColor:"#fff",padding:15,borderRadius:12,borderWidth:1,borderColor:"#eadbd4",fontSize:16,color:"#50362F"},button:{backgroundColor:"#B76E79",padding:16,borderRadius:12,alignItems:"center",marginTop:22},buttonPressed:{opacity:.8},buttonDisabled:{opacity:.6},buttonText:{color:"#fff",fontWeight:"700"},error:{backgroundColor:"#fff0ef",borderColor:"#e6b8b4",borderWidth:1,color:"#9a3731",padding:12,borderRadius:10,marginTop:16,lineHeight:20},security:{color:"#806c64",fontSize:12,lineHeight:18,marginTop:16},link:{color:"#B76E79",fontWeight:"700",marginTop:22},topRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},logout:{padding:10,backgroundColor:"#ead0d2",borderRadius:10},logoutText:{color:"#50362F",fontWeight:"700"},nav:{flexDirection:"row",gap:10,marginTop:18,flexWrap:"wrap"},navLink:{backgroundColor:"#ead0d2",padding:11,borderRadius:10,color:"#50362F",fontWeight:"700",fontSize:12},stats:{flexDirection:"row",gap:8,marginTop:20},stat:{flex:1,backgroundColor:"#fff",padding:12,borderRadius:13},statValue:{fontSize:18,fontWeight:"700",color:"#50362F"},statLabel:{fontSize:11,color:"#806c64",marginTop:4},header:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},section:{fontSize:21,color:"#50362F",fontWeight:"700",marginVertical:20},refresh:{color:"#B76E79",fontWeight:"700"},card:{backgroundColor:"#fff",padding:15,borderRadius:15,marginBottom:12},name:{fontSize:17,fontWeight:"700",color:"#50362F"},meta:{fontSize:12,color:"#806c64",marginTop:5},status:{fontSize:11,color:"#B76E79",fontWeight:"700",marginTop:9},actions:{flexDirection:"row",gap:8,flexWrap:"wrap",marginTop:12},action:{padding:10,backgroundColor:"#f2e3e1",borderRadius:9},actionText:{color:"#50362F",fontWeight:"700"}});
