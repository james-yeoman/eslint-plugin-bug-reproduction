import { Input } from "../form/BasicComponents";

export const HelloWorld = () => {
  return (
    <form>
      <label>Hello, who are you?</label>
      <Input name="nameInput" />
    </form>
  );
};
