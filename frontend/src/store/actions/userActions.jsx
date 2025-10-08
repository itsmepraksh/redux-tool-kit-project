
import axios from "../../api/axiosconfig";
import { loaduser } from "../reducers/userSlice";

export const asynccurrentuser = (user)=> async (dispatch,getState) =>{
    try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (user) dispatch(loaduser(user))
        else console.log("user not loggedIn")
    } catch (err) {
        console.error(err)
    }
}


export const asynclogoutuser = (user)=> async (dispatch,getState) =>{
    try {
        localStorage.setItem("user","");
    } catch (err) {
        console.log(err)
    }
}

 
export const asyncloginuser = (user) => async (dispatch, getState) => {
    try {
          const {data} = await axios.get(`/users?email=${user.email}&password=${user.password}`);
            console.log(data[0])
            localStorage.setItem("user",JSON.stringify(data[0]));
    } catch (err) {
        console.error(err)
    }
}

export const asyncregisteruser = (user) => async (dispatch, getState) => {
    try {
        const res = await axios.post('/users', user);
        console.log(res)

    } catch (err) {
        console.log(err)
    }
} 