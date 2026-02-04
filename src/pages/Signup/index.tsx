import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signup } from "../../redux/userSlice";
import type { AppDispatch } from "../../redux/store";
import { Button } from "../../components/Button";

export const Signup = () => {
    const [name, setName] = useState("");
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const handleSignup = () => {
        if (name.trim()) {
            dispatch(signup(name));
            navigate("/main");
        }
    };

    return (
        <div className="w-full h-screen flex justify-center items-center bg-gray-200 fixed top-0 left-0">
            <div className="bg-white p-6 w-[500px] max-w-[90%] rounded-2xl shadow-md border border-gray-300 flex flex-col">
                <h2 className="text-2xl font-bold mb-6 text-black">
                    Welcome to CodeLeap network!
                </h2>
                <label className="block mb-2 text-base text-black">
                    Please enter your username
                </label>
                <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full p-2 border border-gray-400 rounded-lg mb-4 text-sm focus:outline-none focus:border-blue-500"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <div className="flex justify-end w-full">
                    <Button onClick={handleSignup} disabled={!name.trim()}>
                        Enter
                    </Button>
                </div>
            </div>
        </div>
    );
};
