import { useEffect, useState } from "react";
export function useSession(){const [token,setToken]=useState(()=>sessionStorage.getItem("access_token"));useEffect(()=>{if(token)sessionStorage.setItem("access_token",token);else sessionStorage.removeItem("access_token")},[token]);return {token,setToken}}
