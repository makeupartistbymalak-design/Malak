import {createClient} from "https://esm.sh/@supabase/supabase-js@2";
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type"}});
 if(req.method!=="POST")return new Response("Method not allowed",{status:405});
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const authorization=req.headers.get("Authorization");if(!authorization)return new Response("Unauthorized",{status:401});
 const client=createClient(url,anon,{global:{headers:{Authorization:authorization}}});
 const {data:{user},error}=await client.auth.getUser();if(error||!user)return new Response("Unauthorized",{status:401});
 const admin=createClient(url,service);
 const {error:appointmentsError}=await admin.from("appointments").update({customer_id:null,customer_name:"Deleted customer",phone:"",email:null,event_address:null,notes:null}).eq("customer_id",user.id);\n if(appointmentsError)return new Response(appointmentsError.message,{status:500});\n await admin.from("reviews").update({customer_id:null,customer_name:"Deleted customer"}).eq("customer_id",user.id);\n const {error:deleteError}=await admin.auth.admin.deleteUser(user.id);
 if(deleteError)return new Response(deleteError.message,{status:500});
 return new Response(JSON.stringify({deleted:true}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}});
});
