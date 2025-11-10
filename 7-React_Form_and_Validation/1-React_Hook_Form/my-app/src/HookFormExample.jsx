import { useForm } from "react-hook-form";

function HookFormExample() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    alert(`Name: ${data.name}, Email: ${data.email}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>React Hook Form</h2>
      <input type="text" placeholder="Enter name" {...register("name")} />
      <br />
      <input type="email" placeholder="Enter email" {...register("email")} />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default HookFormExample;
