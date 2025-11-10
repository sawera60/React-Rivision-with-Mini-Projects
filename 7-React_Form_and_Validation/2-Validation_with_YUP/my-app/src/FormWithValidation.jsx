import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
});

function FormWithValidation() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Form with Yup Validation</h2>

      <input type="text" placeholder="Enter name" {...register("name")} />
      <p style={{ color: "red" }}>{errors.name?.message}</p>

      <input type="email" placeholder="Enter email" {...register("email")} />
      <p style={{ color: "red" }}>{errors.email?.message}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default FormWithValidation;
