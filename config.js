/* Public navigation only. Never place API secrets or employee records here. */
window.BO_CONFIG = Object.freeze({
  "oauthClientId": "902506629282-8n6vn8nrhghs1hfo90t8n839vekeuimb.apps.googleusercontent.com",
  "dataMartSheetId": "1QWwIfAww9d-UuS9UbGFhmhZ3Ai6AShwBaOHiXsOPGKQ",
  "plannerSheetId": "1xVJcCsnjubEIq8Sy9FcTp7wQV_i_pNnqfMab_Rpcq18",
  "chatUrl": "https://script.google.com/macros/s/AKfycbzJ3xsfQx2w1SxgJlGo0TpzqJXsz4MjSAYqzfTV74KQpZ0L7xkPgMNa5BOhA_pysAAY/exec",
  "workspaceUrl": "https://script.google.com/macros/s/AKfycbxBtL9ICf2b7G8pIlUqdzBZH4yEPAklTRr8dKXBlU3uF_1HHsYAwkz5VihWJD9Yq1aAxg/exec",
  "asanaMomUrl": "https://app.asana.com/1/1184897653019384/project/1203625569754693/task/1210517627492639?focus=true",
  "looker": {
    "recruitment": {
      "embed": "https://datastudio.google.com/embed/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/1Mb8F",
      "view": "https://lookerstudio.google.com/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/1Mb8F"
    },
    "branding": {
      "embed": "https://datastudio.google.com/embed/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/p_ean40dze7d",
      "view": "https://lookerstudio.google.com/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/p_ean40dze7d"
    },
    "culture": {
      "embed": "https://datastudio.google.com/embed/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/p_yzc2mt7f7d",
      "view": "https://lookerstudio.google.com/reporting/313f182f-91ed-4936-aa7b-659d9e8c5e58/page/p_yzc2mt7f7d"
    }
  }
});


/* Shared Google authorization. Short-lived access token only, scoped to this browser tab.
   No refresh token, client secret, or employee data is persisted by this connector. */
(function sharedGoogleSession(){
 "use strict";
 const KEY="blackowl-tatm:google-session:v1";
 const scopes=["https://www.googleapis.com/auth/spreadsheets","https://www.googleapis.com/auth/drive.readonly","https://www.googleapis.com/auth/userinfo.email"];
 let session=null,pending=null;
 const valid=s=>s&&typeof s.token==="string"&&s.token.length>0&&Number.isFinite(s.expires)&&s.expires>Date.now()+45000&&s.client===window.BO_CONFIG.oauthClientId;
 function removeStored(){try{sessionStorage.removeItem(KEY);}catch(e){}}
 try{const stored=JSON.parse(sessionStorage.getItem(KEY)||"null");if(valid(stored))session=stored;else removeStored();}catch(e){removeStored();}
 function updateButtons(){document.querySelectorAll("[data-bo-google-disconnect]").forEach(b=>{b.hidden=!valid(session);});}
 function clear(){session=null;removeStored();updateButtons();}
 function current(){if(!valid(session)){if(session)clear();return null;}return session;}
 function connect(){
   const active=current();if(active)return Promise.resolve(active);
   if(pending)return pending;
   if(!window.BO_CONFIG.oauthClientId)return Promise.reject(Error("OAuth Client ID belum dikonfigurasi."));
   const oauth=window.google?.accounts?.oauth2;
   if(!oauth)return Promise.reject(Error("Layanan Google masih dimuat. Coba lagi."));
   let resolveRequest,rejectRequest;
   const request=new Promise((resolve,reject)=>{resolveRequest=resolve;rejectRequest=reject;});
   pending=request;
   function fail(message){pending=null;rejectRequest(Error(message));}
   try{
     const client=oauth.initTokenClient({
       client_id:window.BO_CONFIG.oauthClientId,scope:scopes.join(" "),include_granted_scopes:true,
       callback:result=>{
         if(result.error||!result.access_token){fail("Google OAuth: "+(result.error||"Token tidak diterima"));return;}
         const granted=new Set(String(result.scope||"").split(/\s+/));
         if(!granted.has(scopes[0])||!granted.has(scopes[1])||!(granted.has(scopes[2])||granted.has("email"))){
           fail("Izinkan akses Sheets, Drive, dan email agar seluruh workspace dapat terhubung.");return;
         }
         const duration=Number(result.expires_in);
         if(!Number.isFinite(duration)||duration<=45){fail("Token Google tidak valid atau telah kedaluwarsa.");return;}
         session={token:result.access_token,expires:Date.now()+duration*1000,client:window.BO_CONFIG.oauthClientId};
         try{sessionStorage.setItem(KEY,JSON.stringify(session));}catch(e){}
         pending=null;updateButtons();resolveRequest(session);
       },
       error_callback:error=>fail("Koneksi Google tidak selesai: "+(error.type||"popup error"))
     });
     client.requestAccessToken({prompt:""});
   }catch(e){fail(e.message||String(e));}
   return request;
 }
 async function authorizedFetch(url,options){
   const sent=options?.headers?.Authorization||options?.headers?.authorization||"";
   const response=await fetch(url,options);
   if(response.status===401&&session&&sent==="Bearer "+session.token)clear();
   return response;
 }
 function attachDisconnect(button){
   if(!button||button.parentElement?.querySelector("[data-bo-google-disconnect]"))return;
   const b=document.createElement("button");b.type="button";b.className=button.className;
   b.dataset.boGoogleDisconnect="1";b.textContent="Putus Google";b.title="Hapus sesi Google pada tab ini";
   b.hidden=!current();b.addEventListener("click",()=>{clear();window.location.reload();});
   button.insertAdjacentElement("afterend",b);
 }
 window.BO_GOOGLE=Object.freeze({connect,clear,fetch:authorizedFetch,attachDisconnect,get token(){return current()?.token||"";},get expires(){return current()?.expires||0;}});
 setInterval(()=>{current();updateButtons();},15000);
})();
