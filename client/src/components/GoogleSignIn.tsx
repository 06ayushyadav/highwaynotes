// import { useEffect } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";


// export default function GoogleSignIn() {
// const navigate = useNavigate();


// useEffect(() => {
// /* global google */
// // Load Google script dynamically
// const script = document.createElement("script");
// script.src = "https://accounts.google.com/gsi/client";
// script.async = true;
// script.defer = true;
// script.onload = () => {
// google.accounts.id.initialize({
// client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
// callback: handleCredentialResponse,
// });
// google.accounts.id.renderButton(document.getElementById("googleBtn"), {
// theme: "outline",
// size: "large",
// });
// };
// document.body.appendChild(script);
// }, []);


// async function handleCredentialResponse(response: any) {
// try {
// const res = await api.post("/api/auth/", { idToken: response.credential });
// localStorage.setItem("token", res.data.token);
// navigate("/welcome");
// } catch (err) {
// console.error("Google login failed", err);
// }
// }


// return <div id="googleBtn"></div>;
// }