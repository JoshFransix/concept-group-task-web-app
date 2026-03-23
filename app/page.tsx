"use client";

import Header from "./components/Header";
import { useEffect, useState } from "react";
import axiosInstance from "./utils/axios";
import AllTasks from "./components/AllTasks";
import useStore from "./store";

export default function Home() {
  const [searchText, setSearchText] = useState("");
  const storeTasks = useStore((state) => state.tasks);
  const isLoading = useStore((state) => state.isLoading);

  const filteredTasks = storeTasks.filter((task) =>
    task.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  const searchTasks = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const fetchTasks = async () => {
    useStore.setState({ isLoading: true });
    const { data } = await axiosInstance.get("/todos");
    useStore.setState({ tasks: data, isLoading: false });
  };

  useEffect(() => {
    fetchTasks();
  }, []);
  return (
    <div>
      <Header />

      <div className="mx-auto w-10/12 py-16">
        <h2 className="text-center text-lg ">All Tasks</h2>

        {isLoading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="flex flex-col justify-center">
            <input
              onChange={searchTasks}
              placeholder="Search task"
              type="text"
              value={searchText}
              className="mx-auto w-1/2 outline-none border border-gray-200 rounded-lg focus:border-blue-500 transition-all px-4 py-2 my-3"
            />
            <AllTasks tasks={filteredTasks} />
          </div>
        )}

        {filteredTasks.length === 0 && !isLoading && (
          <p className="text-center text-gray-500">No tasks available.</p>
        )}
      </div>
    </div>
  );
}
