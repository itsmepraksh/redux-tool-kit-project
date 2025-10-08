import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { asyncregisteruser } from "../store/actions/userActions";
import { useDispatch } from "react-redux";
 

const Register = () => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const registerHandler = (user) => {
    user.id = nanoid();
    console.log(user);
    dispatch(asyncregisteruser(user))
    navigate('/login')
  };
  return (
    <div className="  px-10 h-[82vh]">
      <form
        onSubmit={handleSubmit(registerHandler)}
        className="flex flex-col gap-3 justify-center items-center border-[1px]   py-10"
      >
        <input
          {...register("name", { required: true })}
          className="bg-zinc-700 w-60 p-1 rounded"
          type="text"
          placeholder="enter your name.."
        />

        <input
          {...register("email", { required: true })}
          className="bg-zinc-700 w-60 p-1 rounded"
          type="email"
          placeholder="enter your email.."
        />
        <input
          {...register("password", { required: true })}
          className="bg-zinc-700 w-60 p-1 rounded"
          type="password"
          placeholder="enter your password.."
        />
        <button
          type="submit"
          className="bg-zinc-500 rounded-lg py-2 w-40 active:scale-[0.9]"
        >
          Register
        </button>
        <p className="flex items-center gap-2 text-sm">
          Already have an account ? <Link className="text-red-300" to="/login">login now</Link>
        </p>
      </form>
    </div>
  );
}

export default Register