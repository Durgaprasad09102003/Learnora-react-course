// handleSubmit validates the registered fields before calling the success callback. Inspect errors.email?.message on failure.
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function Demo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [msg, set] = useState("");
  return (
    <form
      noValidate
      onSubmit={handleSubmit(
        (data) => set(data.email),
        () => set(""),
      )}
    >
      <input
        type="email"
        aria-label="Email"
        {...register("email", {
          required: "Enter email",
          pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
        })}
      />
      <label>
        <input
          type="checkbox"
          {...register("agree", { required: "Consent required" })}
        />
        Agree
      </label>
      <button>Join</button>
      {errors.email?.message || errors.agree?.message || msg}
    </form>
  );
}
