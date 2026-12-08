import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import z from "zod";
import {
  CInput,
  ShowPasswordEye,
  TrelloLogo,
  HidePasswordEye,
  InputError,
} from "@/components";
import trelloLeft from "@/assets/trello-left.svg";
import trelloRight from "@/assets/trello-right.svg";
import { api } from "@/api";
import { LoaderCircle } from "lucide-react";
import { useUser, type IUser } from "@/hooks";
// import loaderIcon from "";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password should be 8 characters long"),
});

export function Login() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const setUser = useUser((state: any) => state.setUser);
  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setDisabled(true);
      setError("");
      const data = loginSchema.parse({ email, password });
      // Make API Calls
      const response = await api.post("/users/login", data);
      setUser(response?.data?.data as IUser);
      navigate("/");
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        err.issues.forEach((error) => {
          if (error.path[0] === "email") {
            setEmailError(error.message);
          }
          if (error.path[0] === "password") {
            setPasswordError(error.message);
          }
        });
      } else {
        setError(err?.response?.data?.message ?? "Incorrect email or password");
      }
    } finally {
      setDisabled(false);
    }
  }

  useEffect(() => {
    setEmailError("");
    setPasswordError("");
  }, [email, password]);

  return (
    <div className="h-screen relative bg-[#fafbfc]">
      <img src={trelloLeft} className="w-92 absolute bottom-0 left-0" />
      <img src={trelloRight} className="w-92 absolute bottom-0 right-0" />
      <div className="bg-white w-fit px-10 py-8 shadow-[0px_0px_10px_#0000001a] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] rounded-[3px]">
        <div aria-label="Trello" role="img" className="w-37.5 m-auto">
          <TrelloLogo />
        </div>
        <p className="font-bold text-center my-4">Log in to continue</p>
        <form onSubmit={onSubmit} className="flex flex-col gap-2">
          <CInput
            label="Email"
            isRequired={true}
            onChange={(e) => setEmail(e.currentTarget.value)}
            isError={emailError.length > 0}
            value={email}
            placeholder={"Enter your email"}
            type="text"
            errorStr={emailError}
          />
          <CInput
            label="Password"
            isRequired={true}
            onChange={(e) => setPassword(e.currentTarget.value)}
            isError={passwordError.length > 0}
            value={password}
            placeholder={"Enter password"}
            type={showPassword ? "text" : "password"}
            errorStr={passwordError}
            IconElement={
              <div
                onClick={() => setShowPassword((prv) => !prv)}
                className="absolute right-1 top-[50%] translate-y-[-50%] w-7 rounded-[3px] hover:bg-[#091e4214] p-1"
              >
                {showPassword ? <HidePasswordEye /> : <ShowPasswordEye />}
              </div>
            }
          />

          <button
            disabled={disabled}
            type="submit"
            className="text-white bg-[#1868DB] w-full p-2.5 rounded-[3px] hover:bg-[#1558BC] active:bg-[#144794] disabled:bg-[#144794] transition-colors ease-in-out font-semibold mt-5 mb-2"
          >
            {disabled ? (
              <LoaderCircle className="m-auto animate-spin" />
            ) : (
              "Log in"
            )}
          </button>
        </form>
        <p
          onClick={() => navigate("/signup")}
          className="cursor-pointer underline hover:no-underline text-sm text-[#0052cc]"
        >
          Create an account
        </p>
        {error.length > 0 && <InputError errorStr={error} />}
      </div>
    </div>
  );
}
