import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return new Response("Method not allowed",{status:405,headers:cors});
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const auth=req.headers.get("Authorization");if(!auth)return new Response("Unauthorized",{status:401,headers:cors});
 const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}}});
 const {data:{user},error:authError}=await userClient.auth.getUser();if(authError||!user)return new Response("Unauthorized",{status:401,headers:cors});
 const admin=createClient(url,service);
 const {data:profile}=await admin.from("profiles").select("role").eq("id",user.id).single();
 if(profile?.role!=="admin")return new Response("Forbidden",{status:403,headers:cors});
 const body=await req.json();const {user_id,title,message,data}=body;
 if(typeof user_id!=="string"||typeof title!=="string"||typeof message!=="string"||!title.trim()||!message.trim())return new Response("title and message are required",{status:400,headers:cors});
 const query=admin.from("device_tokens").select("expo_push_token").eq("user_id",user_id);
 const {data:tokens,error}=await query;if(error)return new Response(error.message,{status:500,headers:cors});
 const {error:insertError}=await admin.from("notifications").insert({user_id:user_id??null,title:title.trim(),body:message.trim(),kind:"admin_message"});
 if(insertError)return new Response(insertError.message,{status:500,headers:cors});
 const messages=(tokens??[]).map(x=>({to:x.expo_push_token,sound:"default",title:title.trim(),body:message.trim(),data:data??{}}));
 const results=[];
 for(let i=0;i<messages.length;i+=100){const response=await fetch("https://exp.host/--/api/v2/push/send",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(messages.slice(i,i+100))});results.push(await response.json());}
 return new Response(JSON.stringify({stored:true,devices:messages.length,expo:results}),{headers:{...cors,"Content-Type":"application/json"}});
});
