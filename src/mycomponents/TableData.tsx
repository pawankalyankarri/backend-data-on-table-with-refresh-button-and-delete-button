import axios from "axios";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

type ApiDataType = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};
const TableData = () => {
  const [data, setData] = useState<ApiDataType[]>([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/todos")
      .then((res) => {
        setData(res.data.todos);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  function handleDelete(id: number) {
    const filteredData = data.filter((item) => item.id !== id);
    setData(filteredData);
  }

  function fetchData() {
    axios
      .get("https://dummyjson.com/todos")
      .then((res) => {
        setData(res.data.todos);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function findLength(item: string){
    return item.length
  }
  return (
    <div>
      <Button className="m-4 cursor-pointer " variant={"outline"} onClick={fetchData}>
        Fetch Data
      </Button>
      {data.length === 0 ? <p className="text-center">Loading Data
      </p> : 
      <Table>
        <TableCaption>Todos Data</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Todo</TableHead>
            <TableHead>Length of Todo</TableHead>
            <TableHead>User ID</TableHead>
            <TableHead>Remove</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.id}</TableCell>
              <TableCell>{item.todo}</TableCell>
              <TableCell>{findLength(item.todo)}</TableCell>
              <TableCell>{item.userId}</TableCell>
              <TableCell>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded cursor-pointer"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>}
    </div>
  );
};
export default TableData;
