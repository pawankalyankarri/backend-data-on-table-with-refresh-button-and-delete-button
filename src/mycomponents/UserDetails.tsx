import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const UserDetails = () => {
  const [fname, setFname] = useState<string>("");
  const [age, setAge] = useState<number | "">("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    if (name === "name") {
      setFname(value);
    } else if (name === "age" ) {
      setAge(value === "" ? "" : Number(value));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (fname.trim() === "" || !isNaN(Number(fname)) || fname.split("").find(char => !isNaN(Number(char)))) {
      alert("Please enter a valid Name");
      return;
    }

    if (age === "" || age <= 0 || age > 100) {
      alert("Please enter a valid Age between 1 and 100");
      return;
    }

    alert(`Name: ${fname} and Age: ${age}`);
    setFname("");
    setAge("");
  }

  return (
    <div>
      <form
        className="w-[50%] m-auto mt-10 flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            type="text"
            id="name"
            name="name"
            value={fname}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="age">Enter your age</Label>
          <Input
            type="number"
            id="age"
            name="age"
            // min={1}
            // max={100}
            value={age}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-2 w-[25%] m-auto">
          <Button className="cursor-pointer" variant="outline" type="submit">
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserDetails;
