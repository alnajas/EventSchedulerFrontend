import React, { useState } from "react";
import { Button, Label, TextInput } from "flowbite-react";
import { useNavigate } from 'react-router-dom';
import { loginUserAPI, registerUserAPI } from "../services/allAPI";

function Auth({ register }) {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleUser = async () => {
    if (register) {
      if (!userData.username || !userData.email || !userData.password) {
        alert('Please fill the form');
        return;
      }
      try {
        const response = await registerUserAPI(userData);
        if (response.status === 200) {
          alert('Registration successful');
          setUserData({ username: "", email: "", password: "" });
          setTimeout(() => navigate('/login'), 2000);
        } else {
          alert('Registration Failed');
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      try {
        const response = await loginUserAPI(userData);
        if (response.status == 200) {
          alert('Login Successful');
          
            setTimeout(() => navigate('/adminEvents'), 2000);
         
        } else {
          alert('Invalid UserDetails');
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-3xl shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        
     
        <div className="p-12 flex flex-col items-center">
          
          <h1 className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-900 via-emerald-900 to-teal-900 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent mb-4 text-center">
            {register ? "Join Events" : "Schedule Events"}
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-md text-center mb-12 leading-relaxed">
            {register ? "Create your account to organize campus events" : "Sign in to manage your events"}
          </p>

   
          <div className="w-full max-w-md space-y-6">
            {register && (
              <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-slate-200/50 hover:shadow-xl transition-all duration-300">
                <Label htmlFor="username" className="text-slate-900 dark:text-slate-200 font-semibold mb-3 block">
                  Full Name
                </Label>
                <TextInput
                  onChange={e => setUserData({...userData, username: e.target.value})}
                  id="username"
                  type="text"
                  placeholder=" Name"
                  className="text-lg"
                  style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "black" }}
                />
              </div>
            )}

            <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-slate-200/50 hover:shadow-xl transition-all duration-300">
              <Label htmlFor="email" className="text-slate-900 dark:text-slate-200 font-semibold mb-3 block">
                Email
              </Label>
              <TextInput
                onChange={e => setUserData({...userData, email: e.target.value})}
                id="email"
                type="email"
                placeholder="events@gmail.com"
                className="text-lg"
                style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "black" }}
              />
            </div>

            <div className="group p-6 rounded-2xl bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-slate-200/50 hover:shadow-xl transition-all duration-300">
              <Label htmlFor="password" className="text-slate-900 dark:text-slate-200 font-semibold mb-3 block">
                Password
              </Label>
              <TextInput
                id="password"
                type="password"
                placeholder="••••••••"
                className="text-lg"
                onChange={e => setUserData({...userData, password: e.target.value})}
                style={{ backgroundColor: "rgba(255,255,255,0.9)", color: "black" }}
              />
            </div>

      
            <Button
              onClick={handleUser}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white w-full text-xl font-black py-6 rounded-3xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300"
            >
              {register ? "Create Account" : "Sign In to Events"}
            </Button>

      
            <div className="text-center pt-4">
              {register ? (
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  Already organizing events?{' '}
                  <button 
                    onClick={() => navigate('/login')}
                    className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
                  >
                    Sign In
                  </button>
                </span>
              ) : (
                <span className="text-slate-600 dark:text-slate-400 text-sm">
                  New to event planning?{' '}
                  <button 
                    onClick={() => navigate('/register')}
                    className="text-emerald-600 font-bold hover:text-emerald-700 transition-colors"
                  >
                    Create Account
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
